import Link from "next/link";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const MATERIAL_CARDS = [
  {
    name: "Dangote Cement (3X, 42.5N)",
    description: "Direct-source Dangote cement, sold individually or by the trailer load.",
    category: "CEMENT",
    unit: "50kg Bag",
    image: "/images/figma/imgImage19.webp",
  },
  {
    name: "BUA Cement",
    description: "Direct-source BUA cement, sold individually or by the trailer load.",
    category: "CEMENT",
    unit: "50kg Bag",
    image: "/images/figma/imgImage20.webp",
  },
  {
    name: "BRC Mesh",
    description: "Standard-gauge welded mesh for slabs, decking and screeds.",
    category: "REINFORCEMENT & STEEL",
    unit: "Per Sheet",
    image: "/images/figma/imgImage21.webp",
  },
  {
    name: "12mm TMT Iron Rod",
    description: "High-tensile TMT reinforcement rod for general structural work.",
    category: "REINFORCEMENT & STEEL",
    unit: "Per Length",
    image: "/images/figma/imgImage22.webp",
  },
  {
    name: "16mm TMT Iron Rod",
    description: "High-tensile TMT reinforcement rod for columns and heavy structural loads.",
    category: "REINFORCEMENT & STEEL",
    unit: "Per Length",
    image: "/images/figma/imgImage23.webp",
  },
  {
    name: "Structural Steel Sections",
    description: "I-beams, channels and angle iron for steel-framed structures.",
    category: "REINFORCEMENT & STEEL",
    unit: "Per Length",
    image: "/images/figma/imgImage24.webp",
  },
];

export default function MaterialsPreview() {
  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal className="inline-flex items-center gap-[10px] py-[10px]">
          <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
          <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
            BUILDING MATERIALS &amp; SUPPLY
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="font-heading max-w-[791px] text-[36px] font-extrabold leading-[1.12] text-[#444] sm:text-[50px] lg:text-[60px]">
            Quality materials for every stage of your build.
          </h2>
          <p className="max-w-[358px] text-[18px] font-medium leading-normal text-[#101010] lg:text-right sm:text-[20px]">
            Cement, steel, blocks, roofing sheets, tiles and more, in stock and ready for dispatch.
            Order online, or send us a quote request directly on WhatsApp.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_CARDS.map((item) => (
            <StaggerItem key={item.name}>
              <Link
                href="/materials"
                className="group flex h-[430px] flex-col overflow-hidden rounded-[10px] bg-white p-[18px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-[274px] w-full overflow-hidden rounded-[10px]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-[26px] items-center justify-center rounded-[50px] bg-[#f67e11]/70 px-3 text-[12px] font-bold uppercase text-[#101010]">
                    In Stock
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex h-[26px] items-center justify-center rounded-[50px] bg-[#696763] px-3 text-[9px] font-bold uppercase text-[#f3f0e8]">
                    {item.category}
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="font-heading text-[18px] font-bold leading-snug text-black">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[14.5px] leading-normal text-[#101010]">
                    {item.description}
                  </p>
                  <div className="mt-2 flex justify-end">
                    <span className="text-[12px] font-semibold text-[#696763]">{item.unit}</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}

          <StaggerItem className="flex items-center justify-center sm:col-span-2 lg:col-span-2">
            <Link
              href="/materials"
              className="group flex h-[180px] w-full max-w-[365px] items-center justify-center gap-[10px] rounded-[20px] bg-[#e4dfd5] px-5 py-3 text-[22px] font-medium text-[#454644] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8d1c4] hover:shadow-md sm:h-[200px] sm:text-[25px]"
            >
              <span>Browse All Materials</span>
              <img
                src="/images/figma/imgGroup2.svg"
                alt=""
                className="size-[25px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
