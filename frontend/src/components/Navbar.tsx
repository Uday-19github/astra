import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE } from '@/data';
import { getPublicPagesConfig } from '@/services/pages.service';
import { getActiveServices } from '@/services/services.service';
import { mergePagesCmsConfig } from '@/types/pagesCms';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { brand, signatureMark as logo } from '@/lib/brand';
import { NAV_ITEMS, PILLARS, PRIMARY_CTA, pillarForService, type PillarKey } from '@/components/tv/content';
import { PillarGlyph } from '@/components/tv/Art';
import '@/components/tv/chrome.css';

const DEFAULT_CTA_TEXTS = new Set(['contact us', 'get in touch', '']);

export const Navbar = () => {
  const location = useLocation();
  const { data: pagesConfig } = useQuery({ queryKey: ['pages-config'], queryFn: getPublicPagesConfig });
  const { data: activeServices } = useQuery({ queryKey: ['activeServices'], queryFn: () => getActiveServices() });

  const websiteSettings = mergePagesCmsConfig(pagesConfig).websiteSettings;
  const customLogo = websiteSettings.logo?.trim() && websiteSettings.logo.trim() !== logo ? websiteSettings.logo.trim() : '';
  const companyName = websiteSettings.companyName?.trim() || SITE.name;
  // A CTA customised in the CMS wins; the stock "Contact Us" default gives way to the brand CTA.
  const cmsCta = websiteSettings.navbar.ctaButtonText?.trim() || '';
  const ctaText = DEFAULT_CTA_TEXTS.has(cmsCta.toLowerCase()) ? PRIMARY_CTA.label : cmsCta;
  const ctaLink = websiteSettings.navbar.ctaButtonLink?.trim() || PRIMARY_CTA.to;
  const showAnnouncement =
    websiteSettings.navbar.announcementBarEnabled && Boolean(websiteSettings.navbar.announcementText?.trim());

  const servicesByPillar = useMemo(() => {
    const groups: Record<PillarKey, Array<{ title: string; slug: string }>> = { build: [], position: [], scale: [] };
    (Array.isArray(activeServices) ? activeServices : [])
      .filter((s) => s?.slug)
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
      .forEach((s) => groups[pillarForService(s)].push({ title: s.title, slug: s.slug }));
    return groups;
  }, [activeServices]);

  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Publish the live header height for sticky sub-navigation and anchor offsets.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const update = () => {
      const h = node.offsetHeight;
      document.documentElement.style.setProperty('--primary-nav-height', `${h}px`);
      window.dispatchEvent(new CustomEvent('primary-nav-height-change', { detail: h }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, [showAnnouncement]);

  useEffect(() => {
    if (showAnnouncement) document.documentElement.setAttribute('data-announcement-bar', 'true');
    else document.documentElement.removeAttribute('data-announcement-bar');
    return () => document.documentElement.removeAttribute('data-announcement-bar');
  }, [showAnnouncement]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setCompact(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  // Escape / outside click for the capabilities menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [menuOpen]);

  // Mobile panel: lock scroll, Escape to close, keep focus inside.
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    const burger = burgerRef.current;
    root.classList.add('tv-no-scroll');
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const panel = document.getElementById('tv-mobile-panel');
    panel?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const focusables = [...panel.querySelectorAll<HTMLElement>('a, button')];
      const all = [burgerRef.current, ...focusables].filter(Boolean) as HTMLElement[];
      const first = all[0];
      const last = all[all.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.classList.remove('tv-no-scroll');
      lenis?.start();
      document.removeEventListener('keydown', onKey);
      burger?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 180);
  };
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const isActive = (to: string) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));
  const servicesActive = isActive('/services') || isActive('/solutions');

  return (
    <div ref={wrapRef} className={cn('tv-nav-wrap', compact && 'is-compact', (menuOpen || mobileOpen) && 'is-open')}>
      {showAnnouncement ? (
        <AnnouncementBar
          text={websiteSettings.navbar.announcementText}
          link={websiteSettings.navbar.announcementLink}
          buttonText={websiteSettings.navbar.announcementButtonText}
        />
      ) : null}
      <header className="tv-nav">
        <div className="tv-nav__bar">
          <Link to="/" className="tv-nav__logo" aria-label={`${customLogo ? companyName : brand.name} — Home`}>
            {customLogo ? (
              <>
                <img src={customLogo} alt="" width={36} height={36} />
                <span>{companyName}</span>
              </>
            ) : (
              <img src={brand.horizontal} alt={brand.name} width={180} height={30} />
            )}
          </Link>

          <nav className="tv-nav__links" aria-label="Primary">
            <ul>
              {NAV_ITEMS.map((item) =>
                'menu' in item && item.menu ? (
                  <li key={item.to} onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
                    <button
                      ref={triggerRef}
                      type="button"
                      className={cn('tv-nav__link', servicesActive && 'is-active')}
                      aria-expanded={menuOpen}
                      aria-controls="tv-capabilities-menu"
                      onClick={() => setMenuOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className="tv-nav__chev" />
                    </button>
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive: a }) => cn('tv-nav__link', a && 'is-active')}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="tv-nav__end">
            <Link to={ctaLink} className="tv-btn tv-btn--ink tv-btn--sm tv-nav__cta">
              {ctaText}
              <ArrowRight aria-hidden />
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="tv-nav__burger"
              aria-expanded={mobileOpen}
              aria-controls="tv-mobile-panel"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span /><span />
            </button>
          </div>
        </div>

        {/* Capabilities menu */}
        <div
          id="tv-capabilities-menu"
          ref={menuRef}
          className="tv-mega"
          data-open={menuOpen}
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
        >
          <div className="tv-mega__inner">
            <div className="tv-mega__intro">
              <span className="tv-eyebrow">What we do</span>
              <p className="tv-h3">One partnership to build, position and scale your venture.</p>
              <Link to="/services" className="tv-link">Explore our capabilities <ArrowRight aria-hidden /></Link>
              <div className="tv-mega__more">
                <Link to="/solutions">Solutions <ArrowUpRight aria-hidden /></Link>
                <Link to="/approach">Our approach <ArrowUpRight aria-hidden /></Link>
              </div>
            </div>
            {PILLARS.map((p) => {
              const services = servicesByPillar[p.key];
              return (
                <div key={p.key} className="tv-mega__col">
                  <Link to={`/services#${p.key}`} className="tv-mega__pillar">
                    <PillarGlyph kind={p.key} />
                    <span><small>{p.index}</small>{p.name}</span>
                  </Link>
                  <p className="tv-mega__sum">{p.summary}</p>
                  <ul>
                    {(services.length ? services.slice(0, 6) : p.capabilities.slice(0, 5).map((c) => ({ title: c, slug: '' }))).map((s) =>
                      s.slug ? (
                        <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
                      ) : (
                        <li key={s.title}><Link to={`/services#${p.key}`}>{s.title}</Link></li>
                      ),
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile panel */}
      <div id="tv-mobile-panel" className="tv-mpanel" data-open={mobileOpen} role="dialog" aria-modal="true" aria-label="Site menu">
        <nav aria-label="Mobile">
          <ol className="tv-mpanel__list">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.to} style={{ ['--i' as string]: i }}>
                <NavLink to={item.to} end={item.to === '/'} className={({ isActive: a }) => cn(a && 'is-active')}>
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ol>
          <div className="tv-mpanel__sub" style={{ ['--i' as string]: NAV_ITEMS.length }}>
            <Link to="/solutions">Solutions</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>
        <div className="tv-mpanel__foot" style={{ ['--i' as string]: NAV_ITEMS.length + 1 }}>
          <Link to={ctaLink} className="tv-btn tv-btn--light tv-btn--block">{ctaText}<ArrowRight aria-hidden /></Link>
          <p>{brand.tagline}</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
