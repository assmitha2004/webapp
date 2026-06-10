import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/animations';

const SectionHeading = ({ eyebrow, title, description, align = 'center' }) => {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <motion.div
      variants={staggerContainer(0.15)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={`flex flex-col gap-5 ${alignment} max-w-3xl ${
        align === 'center' ? 'mx-auto' : ''
      } mb-14 md:mb-20`}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.4em] text-gold-400"
        >
          <span className="h-px w-8 bg-gold-500/50" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-display font-display text-balance"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className="text-base md:text-lg text-ivory/60 leading-relaxed max-w-2xl text-balance"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;