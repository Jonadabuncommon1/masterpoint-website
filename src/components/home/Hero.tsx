"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#e4dfd5] pt-[130px] pb-16 sm:pt-[190px] sm:pb-24 lg:min-h-[829px] lg:pt-[263px] lg:pb-20">
      {/* Subtle blueprint/skyline texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen"
      >
        <Image
          src="/images/figma/imgImage3.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Architectural building photography with subtle ambient drift */}
      <div
        aria-hidden="true"
        className="animate-hero-drift pointer-events-none absolute inset-y-0 right-0 w-full opacity-25 mix-blend-multiply will-change-transform sm:opacity-65 lg:w-[85%] lg:opacity-100"
      >
        <Image
          src="/images/figma/imgImage4.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 85vw, 100vw"
          className="object-cover object-right-top"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="font-heading max-w-[658px] text-[44px] font-extrabold leading-[1.08] sm:text-[64px] lg:text-[80px]"
        >
          <span className="text-[#b8400a]">The </span>
          <span className="text-[#454644]">Foundation</span>
          <span className="text-[#b8400a]"> of Every </span>
          <span className="text-[#454644]">Great Build</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
          className="mt-6 max-w-[648px] text-[18px] font-medium leading-normal text-[#454644] sm:text-[22px]"
        >
          From the ground up to the finishing details, we support your construction journey with
          professional expertise and reliable building material solutions.
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT }}
          className="mt-10 flex flex-wrap items-center gap-4 sm:gap-[30px] lg:pl-[64px]"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#fc5105] px-[20px] py-[15px] text-[18px] font-semibold text-[#f3f0e8] transition-all hover:-translate-y-0.5 hover:bg-[#b8400a] hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:text-[20px]"
          >
            <img
              src="/images/figma/imgCarbonRequestQuote.svg"
              alt=""
              className="size-[20px] shrink-0"
            />
            <span>Get a Quote</span>
          </Link>

          <Link
            href="/materials"
            className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#696763] px-[20px] py-[15px] text-[18px] font-semibold text-[#f3f0e8] transition-all hover:-translate-y-0.5 hover:bg-[#454644] hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:text-[20px]"
          >
            <img
              src="/images/figma/imgUixSharpCategoryBuildingMaterials.svg"
              alt=""
              className="size-[20px] shrink-0"
            />
            <span>Shop Materials</span>
          </Link>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38, ease: EASE_OUT }}
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] font-normal text-[#454644]"
        >
          <span>12+ years of combined experience</span>
          <img src="/images/figma/imgEllipse1.svg" alt="" className="size-[4px]" />
          <span>30+ projects completed nationwide</span>
          <img src="/images/figma/imgEllipse2.svg" alt="" className="size-[4px]" />
          <span>11+ states delivered across</span>
        </motion.div>
      </div>
    </section>
  );
}
