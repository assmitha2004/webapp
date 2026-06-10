import { motion } from 'framer-motion';
import { Quote, Award } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import GlassCard from '@/components/common/GlassCard';
import { fadeUp, slideInLeft, slideInRight, staggerContainer } from '@/utils/animations';
import aadithyaImage from "../../assets/images/aadithya.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-40 w-[500px] h-[500px] bg-gold-700/[0.06] rounded-full blur-[140px] pointer-events-none" />

      <div className="container-premium relative">
        <SectionHeading
          eyebrow="The Maestro"
          title="A Lifetime in Music"
          description="From sold-out arenas to intimate masterclasses — a journey of discipline, passion, and the relentless pursuit of sonic excellence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ============ IMAGE COLUMN (drop real artist photo) ============ */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass">
              <img
              src={aadithyaImage}
              alt="Aadithya SM"
              className="w-full h-full object-cover"
            />

<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Top gold edge */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
            </div>

            
          </motion.div>

          {/* ============ TEXT COLUMN ============ */}
          <motion.div
  variants={staggerContainer(0.12)}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="lg:col-span-7 space-y-6"
>
  <motion.div variants={fadeUp} className="inline-flex items-center gap-3">
    <Quote className="h-5 w-5 text-gold-400" />
    <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400">
      A Note From The Founder
    </span>
  </motion.div>

  <motion.p
    variants={fadeUp}
    className="text-2xl md:text-3xl font-display italic leading-snug text-ivory/90 text-balance"
  >
    "Music isn't taught — it's{" "}
    <span className="text-gradient-gold not-italic font-semibold">
      awakened
    </span>
    . Every voice carries a story waiting to be released."
  </motion.p>

  <motion.div
    variants={fadeUp}
    className="space-y-6 text-ivory/70 leading-relaxed text-lg"
  >
    <p>
      Aadithya SM is a multilingual vocalist and live performer recognized
      for his commanding stage presence, vocal versatility, and contributions
      across the Tamil, Telugu, and Malayalam music industries. With
      experience spanning large-scale concerts, corporate events, cultural
      festivals, and private performances, he has established himself as a
      reliable and engaging live entertainer known for delivering
      high-energy performances with strong audience connection.
    </p>

    <p>
      He first gained wider public recognition through notable appearances
      on leading Tamil television platforms including
      <span className="text-gold-300"> Sun TV’s Rajaparvai </span>
      and
      <span className="text-gold-300"> Vijay TV’s Neeya Naana</span>,
      where his performances received appreciation from acclaimed musicians
      such as
      <span className="text-gold-300"> Yuvan Shankar Raja </span>
      and
      <span className="text-gold-300"> Karthik</span>.
      These appearances helped position him as an emerging voice in the
      South Indian live music space.
    </p>

    <p>
      Over the years, Aadithya has performed alongside prominent artists
      including
      <span className="text-gold-300"> Vijay Antony </span>
      and has been part of several high-profile entertainment events and
      audio launches, including
      <span className="text-gold-300"> Varisu </span>
      and
      <span className="text-gold-300"> Ponniyin Selvan I & II</span>.
      His repertoire spans multiple genres and languages, enabling him to
      cater to diverse audiences across both commercial and cultural
      platforms.
    </p>

    <p>
      In addition to performances across South India, Aadithya has also
      delivered international live shows in
      <span className="text-gold-300"> Singapore </span>
      and
      <span className="text-gold-300"> Sri Lanka</span>,
      expanding his reach to global audiences. Whether performing as a solo
      vocalist or with a fully customizable live band setup, he brings a
      professional approach, strong musical coordination, and adaptable
      performance formats suited for events of varying scales and audiences.
    </p>

    <p>
      Known for combining technical vocal strength with engaging live
      presentation, Aadithya SM continues to build a strong presence in the
      contemporary South Indian live entertainment industry.
    </p>
  </motion.div>

  {/* Stat row */}
</motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;