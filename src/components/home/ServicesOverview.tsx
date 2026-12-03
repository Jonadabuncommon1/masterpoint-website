import Link from "next/link";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const SERVICE_CARDS = [
  {
    title: "Residential Building",
    description:
      "Bespoke family homes and residential estates, built to last from foundation to finishing.",
    image: "/images/figma/imgImage13.webp",
  },
  {
    title: "Commercial Plaza & Office",
    description: "Retail plazas, office blocks and mixed-use commercial developments",
    image: "/images/figma/imgImage14.webp",
  },
  {
    title: "Warehouses & Industrial Units",
    description: "Structurally engineered warehousing and industrial facilities built for heavy use",
    image: "/images/figma/imgImage15.webp",
  },
  {
    title: "Structural Renovation & Retro-fitting",
    description: "Renovation, reinforcements and modernization of existing structures.",
    image: "/images/figma/imgImage16.webp",
  },
  {
    title: "Estate Infrastructure",
    description: "Roads, drainage and shared infrastructure that bring an estate to completion",
    image: "/images/figma/imgImage17.webp",
  },
  {
    title: "Exterior Finishing & Tiles",
    description: "Premium finishing that turns a shell into a place people are proud to hand over",
    image: "/images/figma/imgImage18.webp",
  },
];

export default function ServicesOverview() {
  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal className="inline-flex items-center gap-[10px] py-[10px]">
          <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
          <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
            Construction &amp; Contracting
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-[328px] text-[18px] font-medium leading-normal text-[#101010] sm:text-[20px]">
            From residential homes to large-scale developments, we deliver reliable construction
            solutions tailored to your needs.
          </p>
          <h2 className="font-heading max-w-[791px] text-[36px] font-extrabold leading-[1.12] text-[#b8400a] sm:text-[50px] lg:text-right lg:text-[60px]">
            Construction expertise for every kind of project.
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[20px]">
          {SERVICE_CARDS.map((card) => (
            <StaggerItem key={card.title}>
              <Link
                href="/services"
                className="group relative block h-[400px] overflow-hidden rounded-[10px] bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl sm:h-[451px]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(255, 255, 255, 0) 39.273%, rgba(219, 159, 132, 0.5) 57.564%, rgba(197, 99, 55, 0.817) 76.726%, rgb(184, 64, 10) 100%)",
                  }}
                >
                  <div className="transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="font-heading text-[24px] font-extrabold leading-tight text-white sm:text-[28px]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium leading-normal text-[#e4dfd5]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal delay={0.12} className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-[10px] p-[10px] text-[18px] font-medium text-[#f67e11] transition-colors hover:text-[#b8400a] sm:text-[20px]"
          >
            <span>View All Services</span>
            <img
              src="/images/figma/imgGroup1.svg"
              alt=""
              className="size-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
