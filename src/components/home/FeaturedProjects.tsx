import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";

type TileSpec = {
  slug: string;
  imageIndex?: number;
  heightClass: string;
};

const COLUMNS: TileSpec[][] = [
  [
    { slug: "ikosi-isheri-lagos", heightClass: "h-[255px]" },
    { slug: "port-harcourt", heightClass: "h-[255px]" },
  ],
  [
    { slug: "nationwide-structural", imageIndex: 3, heightClass: "h-[338px]" },
    { slug: "mile-2-lagos", heightClass: "h-[168px]" },
  ],
  [
    { slug: "ikosi-lagos", heightClass: "h-[168px]" },
    { slug: "decorative-concrete", imageIndex: 5, heightClass: "h-[168px]" },
    { slug: "ketu-lagos", heightClass: "h-[168px]" },
  ],
  [
    { slug: "enugu-ezike", heightClass: "h-[120px]" },
    { slug: "nsukka-enugu", heightClass: "h-[281px]" },
  ],
];

function ProjectTile({ spec }: { spec: TileSpec }) {
  const project = projects.find((p) => p.slug === spec.slug);
  if (!project) return null;

  const image = project.images[spec.imageIndex ?? 0] ?? project.images[0];
  if (!image) return null;

  return (
    <Link
      href="/projects"
      className={`group relative block w-full overflow-hidden rounded-[10px] bg-[#e4dfd5] shadow-sm transition-shadow duration-300 hover:shadow-xl ${spec.heightClass}`}
    >
      <Image
        src={image}
        alt={`${project.title} — ${project.location}`}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          backgroundImage:
            "linear-gradient(222deg, rgba(246, 126, 17, 0.01) 2.13%, rgba(246, 126, 17, 0.49) 57.62%, rgba(144, 74, 10, 0.49) 89.37%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-[#e4dfd5] transition-transform duration-300 group-hover:-translate-y-0.5">
        <p className="font-heading text-[20px] font-bold leading-tight drop-shadow-sm">
          {project.title}
        </p>
        <p className="mt-1 text-[12px] font-medium drop-shadow-sm">{project.location}</p>
      </div>
    </Link>
  );
}

export default function FeaturedProjects() {
  return (
    <section className="bg-[#f3f0e8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[100px]">
        <Reveal>
          <div className="inline-flex items-center gap-[10px] py-[10px]">
            <span aria-hidden="true" className="h-[24px] w-[1px] bg-[#454644]" />
            <span className="text-[18px] font-light uppercase tracking-wide text-[#454644] sm:text-[20px]">
              SELECTED PROJECTS
            </span>
          </div>

          <h2 className="font-heading mt-4 text-[36px] font-extrabold leading-[1.12] text-[#444] sm:text-[50px] lg:text-[60px]">
            A closer look at what we build.
          </h2>

          <p className="mt-3 max-w-[886px] text-[18px] font-medium leading-normal text-[#101010] sm:text-[20px]">
            Every project reflects our commitment to quality, thoughtful execution and lasting
            value. Explore some of the work that brings our expertise to life.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLUMNS.map((col, colIndex) => (
            <StaggerItem key={colIndex} className="flex flex-col gap-4">
              {col.map((spec) => (
                <ProjectTile key={spec.slug} spec={spec} />
              ))}
              {colIndex === COLUMNS.length - 1 && (
                <Link
                  href="/projects"
                  className="group flex h-[100px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#e4dfd5] px-5 py-2.5 text-[20px] font-medium text-[#454644] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d8d1c4] hover:shadow-md"
                >
                  <span>View All Projects</span>
                  <img
                    src="/images/figma/imgGroup2.svg"
                    alt=""
                    className="size-[25px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
