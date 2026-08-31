"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Compass, HeartHandshake, ShieldCheck } from "lucide-react";

const stats = [
  { value: "2016", label: "Founded in India" },
  { value: "40K+", label: "Pairs Delivered" },
  { value: "120+", label: "Cities Reached" },
  { value: "4.7★", label: "Customer Rating" },
];

const timeline = [
  {
    year: "2016",
    title: "The Two-Room Workshop",
    desc: "Started in a tiny setup with a single vision: bridge the massive gap between athletic sneakers and rigid formal leather shoes.",
  },
  {
    year: "2019",
    title: "The Zero Break-In Craft",
    desc: "Engineered our signature ultra-soft footbed. No blisters, no break-in period required—comfortable straight out of the box.",
  },
  {
    year: "2022",
    title: "Pan-India Expansion",
    desc: "Crossed 25,000+ happy customers across 100+ cities without compromising on artisanal small-batch craftsmanship.",
  },
  {
    year: "2026",
    title: "Modern Wardrobe Standard",
    desc: "Evolved into a full lifestyle range—crafting footwear and essentials that seamlessly transition from workday to weekend.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Built To Hold Up",
    desc: "Crafted with premium full-grain leathers and high-abrasion soles built for everyday city hustle.",
  },
  {
    icon: HeartHandshake,
    title: "Day-One Comfort",
    desc: "If it doesn't feel effortless the second you slide into it, it goes back to the drawing board.",
  },
  {
    icon: Compass,
    title: "Personal Standard",
    desc: "We only drop pieces that we proudly wear ourselves. No fillers, no fast-fashion shortcuts.",
  },
];

// Motion Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8 lg:py-20">

      {/* Hero Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="text-center"
      >
        <motion.p variants={fadeInUp} className="tag-label text-xs uppercase tracking-widest text-brick font-semibold">
          Our Story
        </motion.p>
        <motion.h1 variants={fadeInUp} className="mt-3 font-display text-4xl tracking-tightest text-ink sm:text-6xl max-w-3xl mx-auto leading-tight">
          BUILT FOR THE MILES IN BETWEEN
        </motion.h1>
        <motion.p variants={fadeInUp} className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-ink/70">
          Voltra started with one belief: the gap between your gym shoes and your dress shoes shouldn&apos;t exist.
          We build footwear and everyday layers that meet seamlessly in the same closet.
        </motion.p>
      </motion.div>

      {/* Dynamic Animated Stats Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6"
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="group rounded-3xl border border-ink/10 bg-bone-dim/60 p-6 text-center transition-all duration-300 hover:border-ink/30 hover:bg-bone hover:shadow-lg"
          >
            <p className="font-display text-3xl sm:text-4xl text-ink group-hover:scale-105 transition-transform duration-300">{s.value}</p>
            <p className="tag-label mt-2 text-[11px] text-ink/50 uppercase tracking-wider">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Interactive Brand Journey / Timeline */}
      <div className="mt-24 sm:mt-32">
        <div className="text-center mb-16">
          <p className="tag-label text-xs uppercase tracking-widest text-ink/40">Evolution</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink tracking-tight">The Journey So Far</h2>
        </div>

        <div className="relative border-l-2 border-ink/15 pl-6 sm:pl-10 ml-4 sm:ml-auto max-w-3xl space-y-12">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Dot Indicator */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink bg-bone transition-colors group-hover:bg-volt">
                <span className="h-2 w-2 rounded-full bg-ink" />
              </span>

              <div className="rounded-2xl border border-ink/10 bg-bone p-6 sm:p-8 transition-shadow hover:shadow-md">
                <span className="tag-label inline-block rounded-full bg-ink/5 px-3 py-1 font-mono text-xs font-semibold text-ink">
                  {item.year}
                </span>
                <h3 className="mt-3 font-display text-xl text-ink sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Core Brand Values */}
      <div className="mt-24 sm:mt-32">
        <div className="text-center mb-16">
          <p className="tag-label text-xs uppercase tracking-widest text-ink/40">Philosophy</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink tracking-tight">Every Pair Must Pass 3 Rules</h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="flex flex-col items-start rounded-3xl border border-ink/10 bg-bone-dim/40 p-8 transition-colors hover:border-ink/30 hover:bg-bone"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-volt">
                  <Icon size={22} />
                </div>
                <h4 className="mt-6 font-display text-xl text-ink">{v.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Modern High-Impact CTA Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-24 sm:mt-32 relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-bone shadow-2xl"
      >
        {/* Subtle Decorative Glow Background */}
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-volt/20 blur-3xl" />
        <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-brick/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-xl">
          <Award className="mx-auto text-volt mb-4" size={32} />
          <h3 className="font-display text-3xl tracking-tightest text-bone sm:text-4xl">
            READY TO STEP INTO BETTER?
          </h3>
          <p className="mt-3 text-sm text-bone/60">
            Explore our latest drop engineered for modern versatility and zero compromises.
          </p>
          <div className="mt-8">
            <Link
              href="/category/new"
              className="tag-label inline-flex items-center gap-2 rounded-full bg-volt px-8 py-4 text-xs font-bold text-ink transition-all duration-300 hover:bg-volt/90 hover:scale-105 shadow-lg"
            >
              SHOP NEW ARRIVALS <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
