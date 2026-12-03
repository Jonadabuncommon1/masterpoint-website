import Link from "next/link";
import Image from "next/image";
import StatCounter from "@/components/shared/StatCounter";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const STATS = [
  {
    value: 12,
    prefix: "",
    suffix: "+",
    color: "text-[#b8400a]",
    title: "years of Experience",
    description: "Experience in construction and materials supply.",
  },
  {
    value: 11,
    prefix: "",
    suffix: "+",
    color: "text-[#fc5105]",
    title: "states reached",
    description: "Locations where we have delivered work.",
  },
  {
    value: 15,
    prefix: "",
    suffix: "+",
    color: "text-[#b8400a]",
    title: "featured projects",
    description: "Residential, commercial and infrastructure work.",
  },
  {
    value: 100,
    prefix: "",
    suffix: "%",
    color: "text-[#fc5105]",
    title: "site supervision",
    description: "Certified supervisors assigned to every building contract.",
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 mix-blend-darken"
      >
        <Image
          src="/images/figma/imgImage10.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal className="inline-flex items-center gap-[10px] py-[10px]">
          <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
          <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
            ABOUT MASTERPOINT
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-4 text-center">
          <h2 className="font-heading mx-auto max-w-[615px] text-[36px] font-extrabold leading-[1.12] text-[#b8400a] sm:text-[52px] lg:text-[60px]">
            Built on experience. Driven by quality.
          </h2>

          <p className="mx-auto mt-6 max-w-[812px] text-[18px] font-medium leading-normal text-[#101010] sm:text-[22px]">
            At Masterpoint, we bring together construction expertise, quality materials and careful
            execution to deliver dependable solutions. Every project is an opportunity to build with
            purpose and create lasting value.
          </p>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#696763] px-[20px] py-[15px] text-[18px] font-semibold text-[#f3f0e8] transition-all hover:-translate-y-0.5 hover:bg-[#454644] hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:text-[20px]"
            >
              <span>Discover Our Story</span>
              <img
                src="/images/figma/imgBoxiconsArrowInUpRightStrokeCircleFilled.svg"
                alt=""
                className="size-[20px] shrink-0"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 rounded-[10px] bg-[#f3f0e8] px-6 py-10 sm:px-10 lg:px-8 lg:py-14">
          <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#454644]/25">
            {STATS.map((stat) => (
              <StaggerItem key={stat.title} className="flex flex-col items-center px-4 text-center">
                <p className={`font-heading text-[60px] font-extrabold leading-none sm:text-[80px] ${stat.color}`}>
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="font-heading mt-4 text-[22px] font-extrabold text-[#454644] sm:text-[25px]">
                  {stat.title}
                </p>
                <p className="mt-3 max-w-[260px] text-[17px] font-medium leading-normal text-[#101010] sm:text-[20px]">
                  {stat.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
