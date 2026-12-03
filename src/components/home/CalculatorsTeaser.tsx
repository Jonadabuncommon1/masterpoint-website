import Link from "next/link";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const TOOLS = [
  {
    title: "Building Material Cost Estimator",
    description: "Get an instant, indicative cost estimate for your project before you speak to us",
    href: "/calculators#cost-estimator",
    icon: "/images/figma/imgGroup5.svg",
    offset: "",
  },
  {
    title: "Cement & Block Quantity Calculator",
    description: "Work out how many blocks and how much cement your building will need.",
    href: "/calculators#quantity-calculator",
    icon: "/images/figma/imgCircumCalculator1.svg",
    offset: "lg:mt-24",
  },
];

export default function CalculatorsTeaser() {
  return (
    <section className="relative overflow-hidden bg-[#b8400a] py-14 sm:py-16 lg:min-h-[494px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay"
      >
        <Image
          src="/images/figma/imgImage9.webp"
          alt=""
          fill
          sizes="100vw"
          className="-scale-y-100 rotate-180 object-cover opacity-80"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[101px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <Reveal>
            <div className="inline-flex items-center gap-[10px] py-[10px]">
              <img src="/images/figma/imgLine3.svg" alt="" className="h-[24px] w-[1px] rotate-90" />
              <span className="text-[18px] font-light uppercase tracking-wide text-[#e4dfd5] sm:text-[20px]">
                PROJECT PLANNING TOOLS
              </span>
            </div>

            <h2 className="font-heading mt-8 max-w-[597px] text-[36px] font-extrabold leading-[1.12] text-[#e4dfd5] sm:text-[50px] lg:text-[60px]">
              Take the guesswork out of building.
            </h2>

            <p className="mt-5 max-w-[545px] text-[18px] font-medium leading-normal text-[#e4dfd5] sm:text-[20px]">
              Use our practical planning tools to estimate project costs and calculate material
              quantities before you get started.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-[22px]">
            {TOOLS.map((tool) => (
              <StaggerItem key={tool.title} className={tool.offset}>
                <Link
                  href={tool.href}
                  className="group flex min-h-[278px] flex-col rounded-[15px] bg-[#e4dfd5] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <img
                    src={tool.icon}
                    alt=""
                    className="size-[50px] shrink-0 transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="font-heading mt-5 text-[22px] font-bold leading-snug text-[#313131]">
                    {tool.title}
                  </h3>
                  <p className="mt-3 text-[18px] font-normal leading-normal text-[#101010]">
                    {tool.description}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
