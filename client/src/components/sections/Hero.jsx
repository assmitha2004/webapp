import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Play,
  Sparkles,
  Instagram,
  Youtube,
  Music2,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  heroTextReveal,
  fadeUp,
  staggerContainer,
} from "@/utils/animations";

import Button from "@/components/common/Button";
import { SITE_CONFIG } from "@/utils/constants";

import heroImage from "../../assets/images/aadithya1.jpeg";

const Hero = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-black"
    >
      {/* ================= BACKGROUND ================= */}

<motion.div
  style={{ y }}
  className="absolute inset-0 z-0 overflow-hidden"
>
  {/* IMAGE CONTAINER */}
  <div
    className="
      absolute
      inset-y-0
      right-0
      w-full
      overflow-hidden
      z-0
    "
  >
    <img
      src={heroImage}
      alt="Aadithya SM"
      className="
        absolute

        right-[-6%]
        top-[-2%]

        h-[122%]
        w-auto
        max-w-none

        object-cover
        object-top

        scale-[1.08]

        brightness-[0.78]
        contrast-[1.1]
        saturate-[1.15]

        opacity-100
      "
      style={{
        maskImage:
          "linear-gradient(to left, black 72%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to left, black 72%, transparent 100%)",
      }}
    />
  </div>

  {/* MAIN BLACK TO GOLD MERGE */}
  <div
    className="absolute inset-0 z-10 pointer-events-none"
    style={{
      background: `
        linear-gradient(
          to right,

          rgba(0,0,0,1) 0%,
          rgba(0,0,0,0.995) 22%,
          rgba(0,0,0,0.985) 38%,
          rgba(0,0,0,0.94) 48%,

          rgba(8,5,0,0.78) 58%,
          rgba(18,10,0,0.52) 66%,

          rgba(50,28,0,0.26) 74%,
          rgba(120,72,0,0.12) 84%,

          rgba(255,180,60,0.05) 92%,

          rgba(0,0,0,0) 100%
        )
      `,
    }}
  />

  {/* EXTRA SOFT GOLD BLEND */}
  <div
    className="
      absolute
      top-0
      right-[22%]
      h-full
      w-[40%]
      z-10
      pointer-events-none
    "
    style={{
      background: `
        linear-gradient(
          to left,
          rgba(255,190,40,0.16),
          rgba(255,170,20,0.08),
          rgba(255,140,0,0.02),
          transparent
        )
      `,
      filter: "blur(80px)",
    }}
  />

  {/* BIG GOLD ATMOSPHERE */}
  <div
    className="
      absolute
      top-[-18%]
      right-[-8%]
      w-[1500px]
      h-[1500px]
      rounded-full
      z-0
      opacity-95
    "
    style={{
      background: `
        radial-gradient(
          circle,

          rgba(255,220,120,0.26) 0%,
          rgba(255,190,60,0.18) 24%,
          rgba(255,150,20,0.10) 42%,
          rgba(255,120,0,0.04) 60%,

          transparent 82%
        )
      `,
      filter: "blur(170px)",
    }}
  />

  {/* CENTER GLOW */}
  <div
    className="
      absolute
      top-[12%]
      right-[28%]
      w-[700px]
      h-[700px]
      rounded-full
      z-0
      opacity-70
    "
    style={{
      background:
        "radial-gradient(circle, rgba(255,210,80,0.22) 0%, transparent 70%)",
      filter: "blur(120px)",
    }}
  />

  {/* VIGNETTE */}
  <div
    className="
      absolute
      inset-0
      z-10
      bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.82)_100%)]
    "
  />

  {/* BOTTOM FADE */}
  <div
    className="
      absolute
      inset-0
      z-10
      bg-gradient-to-b
      from-transparent
      via-transparent
      to-black
    "
  />
</motion.div>


      {/* ================= GRID LINES ================= */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent" />
      </div>

      {/* ================= CONTENT ================= */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 min-h-screen flex items-center"
      >
        <div className="container mx-auto px-6 lg:px-16">
          <motion.div
            variants={staggerContainer(0.15, 0.2)}
            initial="hidden"
            animate="visible"
            className="
              max-w-3xl
              flex flex-col
              items-start
              text-left
              pt-20
            "
          >
            

            {/* TITLE */}
            <motion.h1
              variants={heroTextReveal}
              className="
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-[7rem]
                leading-[0.92]
                tracking-tight
                font-bold
                text-white
              "
            >
              Where Voices
              <br />

              <span className="italic font-normal text-yellow-400">
                Become Legends
              </span>
            </motion.h1>

            {/* FOUNDER */}
            <motion.div
              variants={fadeUp}
              className="
                flex items-center gap-3
                text-white/40
                mt-8
              "
            >
              <span className="h-px w-12 bg-yellow-500/40" />

              <span className="text-xs uppercase tracking-[0.4em] font-mono">
                Founded by Aadithya SM
              </span>

              <span className="h-px w-12 bg-yellow-500/40" />
            </motion.div>

            {/* DESCRIPTION */}
            <motion.p
              variants={fadeUp}
              className="
                mt-8
                max-w-xl
                text-lg md:text-xl
                leading-relaxed
                text-white/70
              "
            >
              A premium music conservatory where world-class artists mentor
              the next generation of singers, performers, and composers.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={fadeUp}
              className="
                flex flex-col sm:flex-row
                items-start sm:items-center
                gap-5
                mt-12
              "
            >
              <Link to="/classes">
                <Button size="lg">
                  Explore Classes
                </Button>
              </Link>

             <div className="flex items-center gap-7">
  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/aadithya.sm?igsh=MWM4eGduajN3azJkeg=="
    target="_blank"
    rel="noopener noreferrer"
    className="
      group
      flex items-center gap-2
      transition-all duration-300
    "
  >
    <Instagram
      className="
        h-4 w-4
        text-yellow-400/70
        transition-all duration-300
        group-hover:text-yellow-300
        group-hover:scale-110
      "
    />

    <span
      className="
        text-sm
        tracking-wide
        text-white/55
        transition-colors duration-300
        group-hover:text-white
      "
    >
      Instagram
    </span>
  </a>

  {/* YOUTUBE */}
  <a
    href="https://youtube.com/@aadithya_sm?si=_CVQoy_3XgmZIdVw"
    target="_blank"
    rel="noopener noreferrer"
    className="
      group
      flex items-center gap-2
      transition-all duration-300
    "
  >
    <Youtube
      className="
        h-4 w-4
        text-yellow-400/70
        transition-all duration-300
        group-hover:text-yellow-300
        group-hover:scale-110
      "
    />

    <span
      className="
        text-sm
        tracking-wide
        text-white/55
        transition-colors duration-300
        group-hover:text-white
      "
    >
      YouTube
    </span>
  </a>

  {/* SPOTIFY */}
  <a
    href="https://open.spotify.com/artist/5mTcAgiWPNZovCBWAwHdvS?si=pj17YZneQLy9G6ElAh_UOA"
    target="_blank"
    rel="noopener noreferrer"
    className="
      group
      flex items-center gap-2
      transition-all duration-300
    "
  >
    <Music2
      className="
        h-4 w-4
        text-yellow-400/70
        transition-all duration-300
        group-hover:text-yellow-300
        group-hover:scale-110
      "
    />

    <span
      className="
        text-sm
        tracking-wide
        text-white/55
        transition-colors duration-300
        group-hover:text-white
      "
    >
      Spotify
    </span>
  </a>
</div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* ================= SCROLL ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="
          absolute bottom-8 left-1/2
          -translate-x-1/2
          z-20
          flex flex-col items-center gap-2
        "
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">
          To Know More, Scroll Down
        </span>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            h-10 w-6
            rounded-full
            border border-white/20
            flex justify-center pt-2
          "
        >
          <ArrowDown className="h-3 w-3 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;