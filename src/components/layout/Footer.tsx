import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

const SOCIALS = [
  { key: "facebook", label: "Facebook", icon: "/images/figma/imgCircumFacebook.svg" },
  { key: "instagram", label: "Instagram", icon: "/images/figma/imgBasilInstagramOutline.svg" },
  { key: "linkedin", label: "LinkedIn", icon: "/images/figma/imgCircumLinkedin.svg" },
  { key: "youtube", label: "YouTube", icon: "/images/figma/imgGroup7.svg" },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#696763] text-[#e4dfd5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 mix-blend-color-burn"
      >
        <Image
          src="/images/figma/imgImage7.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-10 pt-16 sm:px-10 lg:px-[101px] lg:pt-[81px]">
        <StaggerContainer className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_0.7fr] lg:gap-[53px]">
          {/* Left column: Tagline, Address, Socials */}
          <StaggerItem className="flex flex-col gap-[23px]">
            <h2 className="font-heading text-[36px] font-extrabold leading-tight text-[#e4dfd5] sm:text-[46px] lg:text-[55px] lg:leading-[1.1]">
              Building better,
              <br />
              one project at a time.
            </h2>

            <div className="flex items-start gap-[18px]">
              <img
                src="/images/figma/imgGroup6.svg"
                alt=""
                className="mt-1 size-[30px] shrink-0"
              />
              <p className="max-w-[533px] text-[16px] font-medium italic leading-normal text-[#e4dfd5] sm:text-[20px]">
                27 Timber Shade, Urban Girls Road, Adjacent to Ogbons Aluminium &amp; Peace Line,
                Nsukka, Enugu State
              </p>
            </div>

            <div className="flex items-center gap-[30px] pt-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href="#"
                  aria-label={s.label}
                  className="transition-transform hover:-translate-y-0.5 hover:opacity-80"
                >
                  <img src={s.icon} alt={s.label} className="size-[36px] sm:size-[40px]" />
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* Middle column: Get in Touch */}
          <StaggerItem className="flex flex-col items-start lg:items-center">
            <div className="w-full max-w-[290px]">
              <h3 className="text-[20px] font-bold uppercase text-[#e4dfd5] sm:text-[22px] lg:text-center">
                Get in Touch
              </h3>

              <div className="mt-5 space-y-6">
                <div className="flex items-start gap-[26px]">
                  <img
                    src="/images/figma/imgFamiconsCallOutline.svg"
                    alt=""
                    className="mt-1 size-[30px] shrink-0"
                  />
                  <div className="flex flex-col gap-[2px] text-[18px] font-medium sm:text-[20px]">
                    {company.phones.map((p) => (
                      <a
                        key={p.tel}
                        href={`tel:${p.tel}`}
                        className="underline decoration-solid underline-offset-4 transition-opacity hover:opacity-80"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-[26px]">
                  <img
                    src="/images/figma/imgCooliconsBuildingOfficeSharp.svg"
                    alt=""
                    className="mt-1 size-[30px] shrink-0"
                  />
                  <p className="text-[18px] font-medium leading-normal sm:text-[20px]">
                    Monday - Saturday: 8:00AM - 6:00PM
                  </p>
                </div>

                <div className="flex items-start gap-[26px]">
                  <img
                    src="/images/figma/imgIcOutlineEmail.svg"
                    alt=""
                    className="mt-0.5 size-[30px] shrink-0"
                  />
                  <a
                    href={`mailto:${company.email}`}
                    className="break-all text-[16px] font-medium underline decoration-solid underline-offset-4 transition-opacity hover:opacity-80 sm:text-[18px]"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Right column: Quick Links */}
          <StaggerItem className="flex flex-col gap-[17px] text-left lg:items-end lg:text-right">
            <h3 className="text-[20px] font-bold uppercase text-[#e4dfd5]">QUICK LINKS</h3>
            <Link href="/about" className="text-[18px] font-medium transition-opacity hover:opacity-80 sm:text-[20px]">
              About Us
            </Link>
            <Link href="/services" className="text-[18px] font-medium transition-opacity hover:opacity-80 sm:text-[20px]">
              Our Services
            </Link>
            <Link href="/materials" className="text-[17px] font-medium transition-opacity hover:opacity-80 sm:text-[18px]">
              Building Materials &amp; Supply
            </Link>
            <Link href="/projects" className="text-[18px] font-medium transition-opacity hover:opacity-80 sm:text-[20px]">
              Projects
            </Link>
          </StaggerItem>
        </StaggerContainer>

        {/* Divider */}
        <div className="mt-14 border-t border-[#e4dfd5]/40" />

        {/* Bottom Logo & Copyright */}
        <Reveal delay={0.15} className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-[20px]">
          <img
            src="/images/figma/imgFrame.svg"
            alt="Masterpoint Resources Ltd"
            className="h-[70px] w-auto sm:h-[85px]"
          />
          <div className="flex items-center gap-[10px]">
            <img src="/images/figma/imgGroup8.svg" alt="" className="size-[16px]" />
            <p className="text-[16px] font-medium text-[#e4dfd5] sm:text-[20px]">
              Copyright 2026 . All Rights Reserved
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
