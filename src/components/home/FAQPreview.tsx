"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const HOME_FAQS = [
  {
    question: "What is your mobilisation deposit requirement for construction?",
    answer:
      "We typically require an agreed mobilisation deposit upon contract signing to cover initial site setup, material procurement, and crew deployment. Remaining payments are tied to verified construction milestones.",
  },
  {
    question: "Do you deliver building materials directly to site?",
    answer:
      "Yes. We deliver cement, reinforcement steel, blocks, roofing sheets, tiles, and other materials directly to your construction site across Nigeria.",
  },
  {
    question: "What warranties do you offer on completed structures?",
    answer:
      "We provide a 2 to 5 year structural warranty on completed construction contracts, backed by certified site supervision and quality inspections at every stage.",
  },
  {
    question: "What payment terms apply to building materials?",
    answer:
      "Building materials can be ordered online or via WhatsApp quote with payment prior to dispatch. Bulk and trailer-load orders have dedicated scheduling and invoice terms.",
  },
  {
    question: "What happens if materials arrive damaged?",
    answer:
      "Every delivery is inspected on arrival with your site representative. Any damaged or short-delivered items are promptly replaced or reconciled at no extra cost to you.",
  },
];

export default function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[104px]">
        <Reveal className="inline-flex items-center gap-[10px] py-[10px]">
          <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
          <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
            COMMON QUESTIONS
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-4 text-center">
          <h2 className="font-heading text-[36px] font-extrabold leading-[1.12] text-[#b8400a] sm:text-[50px] lg:text-[60px]">
            Frequently Asked Questions.
          </h2>
          <p className="mx-auto mt-3 max-w-[824px] text-[18px] font-medium leading-normal text-[#101010] sm:text-[20px]">
            From our construction services to building materials supply, find answers to common
            questions about working with Masterpoint and getting your project started.
          </p>
        </Reveal>

        <StaggerContainer className="mx-auto mt-12 flex max-w-[1196px] flex-col gap-[18px]">
          {HOME_FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <StaggerItem
                key={item.question}
                className="rounded-[20px] bg-[rgba(214,170,151,0.44)] px-6 py-7 transition-colors hover:bg-[rgba(214,170,151,0.58)] sm:px-[28px] sm:py-[39px]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-[20px] font-bold leading-snug text-[#313131] sm:text-[26px] lg:text-[30px]">
                    {item.question}
                  </span>
                  <img
                    src="/images/figma/imgAkarIconsChevronDownSmall.svg"
                    alt=""
                    className={`size-[26px] shrink-0 transition-transform duration-300 sm:size-[30px] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-5 text-[16px] leading-relaxed text-[#313131]/85 sm:text-[18px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
