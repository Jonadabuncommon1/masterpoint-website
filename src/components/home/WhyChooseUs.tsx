import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const STANDARDS = [
  {
    title: "Quality assurance",
    description: "Quality processes and inspection.",
    icon: "/images/figma/imgGroup3.svg",
    bg: "bg-[#ffdfc1]",
  },
  {
    title: "Professional expertise",
    description: "Skilled construction professionals.",
    icon: "/images/figma/imgGroup4.svg",
    bg: "bg-[#e4dfd5]",
  },
  {
    title: "Reliable supply",
    description: "Building material sourcing and delivery.",
    icon: "/images/figma/imgIconovenStockLevel.svg",
    bg: "bg-[#ffdfc1]",
  },
  {
    title: "Project accountability",
    description: "Supervision and project oversight.",
    icon: "/images/figma/imgUixAccountability.svg",
    bg: "bg-[#e4dfd5]",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal className="inline-flex items-center gap-[10px] py-[10px]">
          <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
          <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
            WHY Choose Masterpoint?
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-4 text-center">
          <h2 className="font-heading text-[36px] font-extrabold leading-[1.12] text-[#444] sm:text-[50px] lg:text-[60px]">
            Built on standards that matter.
          </h2>
          <p className="mt-3 text-[18px] font-medium text-[#101010] sm:text-[20px]">
            A commitment to quality, accountability and dependable project delivery.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item) => (
            <StaggerItem
              key={item.title}
              className={`group flex min-h-[206px] flex-col rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${item.bg}`}
            >
              <img
                src={item.icon}
                alt=""
                className="size-[52px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
              />
              <h3 className="font-heading mt-4 text-[22px] font-bold text-[#313131]">
                {item.title}
              </h3>
              <p className="mt-2 text-[18px] font-normal leading-normal text-[#101010]">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
