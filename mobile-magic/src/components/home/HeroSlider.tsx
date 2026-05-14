"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    title: "Upgrade your home, intelligently",
    subtitle: "ACs, refrigerators, washers — curated deals with premium support.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    cta: "Shop appliances",
    href: "/products?category=home-appliances",
  },
  {
    title: "Flagship smartphones, real prices",
    subtitle: "Latest chipsets, pro cameras, and fast delivery across India.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600&q=80",
    cta: "Browse smartphones",
    href: "/products?category=smartphones",
  },
  {
    title: "Cinema at home",
    subtitle: "4K QLED panels with vivid color and smooth motion.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1600&q=80",
    cta: "Explore TVs",
    href: "/products?category=televisions",
  },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const active = useMemo(() => slides[i], [i]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-[0_40px_120px_-60px_rgba(34,211,238,0.45)]">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
      <AnimatePresence mode="wait">
        <motion.div
          key={active.title}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.15 }}
          transition={{ duration: 0.45 }}
          className="relative grid min-h-[420px] grid-cols-1 lg:grid-cols-2"
        >
          <div className="relative z-[1] flex flex-col justify-center gap-5 p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">Mobile Magic</p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">{active.title}</h1>
            <p className="max-w-xl text-base text-slate-300 sm:text-lg">{active.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={active.href}
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                {active.cta}
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/40"
              >
                View all products
              </Link>
            </div>
            <div className="flex gap-2 pt-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={`h-1.5 flex-1 rounded-full transition ${idx === i ? "bg-cyan-400" : "bg-white/15 hover:bg-white/30"}`}
                />
              ))}
            </div>
          </div>
          <div className="relative min-h-[260px] lg:min-h-full">
            <Image
              src={active.image}
              alt=""
              fill
              priority
              className="object-cover opacity-90"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:bg-gradient-to-l" />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
