import Image from "next/image";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/shared/MotionPrimitives";

export default function CTABanner() {
  return (
    <section className="bg-[#f3f0e8] px-6 pb-16 sm:px-10 sm:pb-24 lg:px-[100px]">
      <Reveal className="relative mx-auto max-w-[1236px] overflow-hidden rounded-[10px] bg-[#454644] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
        >
          <Image
            src="/images/figma/imgImage5.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative flex flex-col items-center">
          <h2 className="font-heading max-w-[850px] text-[32px] font-extrabold leading-[1.15] text-[#fc5105] sm:text-[42px] lg:text-[50px]">
            Every great project starts with the right partner.
          </h2>

          <p className="mt-5 max-w-[575px] text-[18px] font-medium leading-normal text-[#e4dfd5] sm:text-[20px]">
            Whether you&apos;re planning a construction project or sourcing building materials,
            let&apos;s help you take the next step.
          </p>

          <a
            href={whatsappLink(
              "Hello Masterpoint, I would like to make an enquiry about a project."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full max-w-[466px] items-center justify-center gap-[10px] rounded-[10px] bg-[#e4dfd5] px-[20px] py-[15px] text-[18px] font-semibold text-[#454644] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:text-[20px]"
          >
            <img
              src="/images/figma/imgLogosWhatsappIcon.svg"
              alt=""
              className="size-[20px] shrink-0"
            />
            <span>Get in Touch</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
