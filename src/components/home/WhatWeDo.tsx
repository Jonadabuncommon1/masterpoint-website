import Link from "next/link";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

export default function WhatWeDo() {
  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="inline-flex shrink-0 items-center gap-[10px] py-[10px]">
            <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
            <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
              WHAT WE DO
            </span>
          </div>

          <h2 className="font-heading max-w-[931px] text-[26px] font-bold leading-[1.2] text-[#b8400a] sm:text-[35px]">
            We combine expert construction services with quality building materials, providing
            practical solutions for every stage of your building journey.
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-[20px]">
          {/* Card 1: Construction & Contracting */}
          <StaggerItem className="group flex flex-col overflow-hidden rounded-[5px] border border-[#e4dfd5] bg-white transition-shadow duration-300 hover:shadow-xl">
            <div className="relative h-[320px] w-full overflow-hidden sm:h-[440px] lg:h-[510px]">
              <Image
                src="/images/figma/imgImage11.webp"
                alt="Construction & Contracting"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-[28px]">
              <h3 className="font-heading text-[28px] font-bold leading-tight text-[#454644] sm:text-[35px]">
                Construction &amp; Contracting
              </h3>
              <p className="mt-2 max-w-[548px] text-[14px] leading-normal text-[#454644]">
                From initial planning and project execution to the finishing details, we deliver
                construction solutions built around your needs.
              </p>
              <div className="mt-6 flex justify-end">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#f67e11] px-4 py-[10px] text-[14px] font-medium text-[#313131] transition-all hover:bg-[#fc5105] hover:text-white active:scale-[0.98]"
                >
                  <span>Explore Our Services</span>
                  <img
                    src="/images/figma/imgGroup.svg"
                    alt=""
                    className="size-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Building Materials */}
          <StaggerItem className="group flex flex-col overflow-hidden rounded-[5px] border border-[#e4dfd5] bg-white transition-shadow duration-300 hover:shadow-xl">
            <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[393px]">
              <Image
                src="/images/figma/imgImage12.webp"
                alt="Building Materials"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-[24px]">
              <h3 className="font-heading text-[28px] font-bold leading-tight text-[#454644] sm:text-[35px]">
                Building Materials
              </h3>
              <p className="mt-2 max-w-[517px] text-[14px] leading-normal text-[#454644]">
                Source quality building materials you can rely on, with the right products to keep
                your project on track.
              </p>
              <div className="mt-6 flex justify-end">
                <Link
                  href="/materials"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#f67e11] px-4 py-[10px] text-[14px] font-medium text-[#313131] transition-all hover:bg-[#fc5105] hover:text-white active:scale-[0.98]"
                >
                  <span>Browse Materials</span>
                  <img
                    src="/images/figma/imgGroup.svg"
                    alt=""
                    className="size-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
