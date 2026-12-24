import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { FAQs as STATIC_FAQS } from '@/data';
import { getActiveFAQs } from '@/services/faq.service';
import { RichTextContent } from '@/components/common/RichTextContent';
import { Reveal } from './Reveal';

type Page = 'home' | 'services' | 'work' | 'careers' | 'contact' | 'all';

/** CMS FAQs (static seed before the first successful fetch), filtered by page. */
export function TvFaq({ page, limit = 6 }: { page: Page; limit?: number }) {
  const { data, isSuccess } = useQuery({ queryKey: ['faqs'], queryFn: getActiveFAQs, staleTime: 5 * 60 * 1000 });
  const items = useMemo(() => {
    const all = isSuccess
      ? (data ?? []).map((f) => ({ id: f.faqId, question: f.question, answer: f.answer, page: f.page as string }))
      : STATIC_FAQS.map((f) => ({ id: f.id, question: f.question, answer: f.answer, page: (f as { page?: string }).page || 'all' }));
    return all.filter((f) => page === 'all' || f.page === page || f.page === 'all').slice(0, limit);
  }, [data, isSuccess, page, limit]);

  if (!items.length) return null;
  return (
    <Reveal className="tv-faq">
      {items.map((f) => (
        <details key={f.id}>
          <summary>
            <span>{f.question}</span>
            <Plus aria-hidden />
          </summary>
          <RichTextContent content={f.answer} className="tv-faq__a" />
        </details>
      ))}
    </Reveal>
  );
}
