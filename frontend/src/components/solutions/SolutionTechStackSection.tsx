import { SolutionDetail } from '@/data/solutions';
import { motion, useReducedMotion } from 'framer-motion';
import { TechStackLogo } from '@/components/common/TechStackLogo';
import { getTechBrandStyle } from '@/lib/techStackLogos';

interface SectionProps {
  solution: SolutionDetail;
}

export const SolutionTechStackSection = ({ solution }: SectionProps) => {
  const prefersReducedMotion = useReducedMotion();
  const technologies = solution.techStack ?? [];

  const containerVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.05 },
    },
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 120 },
    },
  };

  if (technologies.length === 0) return null;

  return (
    <section
      id="tech-stack"
      className="relative h-fit w-full scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8"
    >
      <h2 className="mb-4 font-display text-base md:text-lg font-bold text-slate-900 leading-snug">
        {solution.sectionCopy?.techStackTitle || 'Technology Stack'}
      </h2>
      <p className="mb-4 text-base text-slate-500">
        {solution.sectionCopy?.techStackSubtitle ||
          'Our core execution stacks and tools mapped to this solution:'}
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex w-full flex-wrap gap-2.5 pb-2.5"
      >
        {technologies.map((tech) => {
          const style = getTechBrandStyle(tech);
          return (
            <motion.span
              key={tech}
              variants={itemVariants}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 1.06,
                      y: -2,
                      boxShadow: `0 4px 12px ${style.glowColor}`,
                    }
              }
              style={{
                backgroundColor: style.bg,
                borderColor: style.borderColor,
                color: '#16385d',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="inline-flex shrink-0 cursor-default select-none items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200"
            >
              <TechStackLogo name={tech} size="sm" className="h-3.5 w-3.5" />
              {tech}
            </motion.span>
          );
        })}
      </motion.div>
    </section>
  );
};

export default SolutionTechStackSection;
