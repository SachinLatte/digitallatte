import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "../../../utils/assetPath";
import { leftColumnProjects, rightColumnProjects } from "../../../data/caseStudies";
import CaseStudiesDisclosure from "./CaseStudiesDisclosure";
import styles from "./CaseStudiesGrid.module.css";

const initialColumnCount = 3;
const gridId = "case-studies-grid";
const firstAdditionalId = "more-case-studies";

function getColumns(projects) {
  const remaining = new Map(projects.map((project) => [project.slug, project]));
  const [left, right] = [leftColumnProjects, rightColumnProjects].map((previews) =>
    previews.flatMap((preview) => {
      const project = remaining.get(preview.slug);
      if (!project) return [];
      remaining.delete(preview.slug);
      return [{ ...preview, image: project.image || preview.image }];
    }),
  );

  for (const project of remaining.values()) {
    const column = left.length <= right.length ? left : right;
    column.push({
      slug: project.slug,
      image:
        project.image ||
        project.topBannerImg ||
        project.brandInfoImg ||
        project.creativeGrid?.[0]?.images?.[0]?.src ||
        "/img/case-study-bg.webp",
      title: project.title || project.client,
      description: project.metaDescription || [project.description].flat()[0] || "",
    });
  }

  return [left, right];
}

function CaseStudyPreview({ project, additional, id }) {
  return (
    <Link
      href={`/case-studies/${project.slug}`}
      id={id}
      prefetch={false}
      aria-label={`Read case study: ${project.title}`}
      className={`group relative mb-12 block w-full scroll-mt-24 overflow-hidden border border-neutral-100 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a85000] ${
        additional ? styles.additional : ""
      }`}
    >
      <Image
        src={getAssetPath(project.image)}
        alt={`${project.title} - Digital Marketing Case Study by Digital Latte`}
        width={600}
        height={400}
        sizes="(max-width: 769px) 92vw, 42vw"
        loading="lazy"
        className="h-auto w-full object-cover transition-all duration-500 ease-out group-hover:grayscale motion-safe:group-hover:scale-105"
      />

      <div className="absolute inset-0 z-10 flex select-none flex-col justify-end bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-visible:opacity-100">
        <h3 className="mb-2 font-sans text-[20px] leading-tight font-medium tracking-wide text-white">
          {project.title}
        </h3>
        <p className="mb-4 font-libre text-[15px] leading-relaxed font-light text-neutral-300">
          {project.description}
        </p>
        <span className="text-xs font-semibold tracking-wider text-[#ff9000]">
          Read More
        </span>
      </div>
    </Link>
  );
}

export default function CaseStudiesGrid({ projects = [] }) {
  const [left, right] = getColumns(projects);
  const initialTotal = initialColumnCount * 2;
  const leftCount = initialTotal - Math.min(right.length, initialColumnCount);
  const rightCount = initialTotal - Math.min(left.length, initialColumnCount);
  const hasMore = left.length + right.length > initialTotal;
  const firstAdditional = left[leftCount] ?? right[rightCount];

  if (!left.length && !right.length) {
    return <p className="text-center">No case studies have been published yet.</p>;
  }

  return (
    <div className={`${styles.section} flex w-full flex-col items-center`}>
      <div id={gridId} className="flex w-full flex-row items-start justify-between gap-[250px] w769:flex-col w769:gap-0">
        <div className="flex w-[46%] flex-col w769:w-full">
          {left.map((project, index) => (
            <CaseStudyPreview
              key={project.slug}
              project={project}
              additional={index >= leftCount}
              id={project === firstAdditional ? firstAdditionalId : undefined}
            />
          ))}
        </div>
        <div className="flex w-[46%] flex-col w769:w-full">
          <div className="mt-4 mb-12 pr-4 text-left select-none w769:pr-0">
            <h2 className="font-sans text-[40px] leading-[60px] font-light tracking-wide text-[#211a0f] uppercase w1025:text-[28px] w1025:leading-[36px] w769:text-[26px]">
              <strong className="font-bold">Explore</strong> Our{" "}
              <br className="hidden md:block" /> Digital Marketing Case Studies
            </h2>
          </div>
          {right.map((project, index) => (
            <CaseStudyPreview
              key={project.slug}
              project={project}
              additional={index >= rightCount}
              id={project === firstAdditional ? firstAdditionalId : undefined}
            />
          ))}
        </div>
      </div>

      {hasMore && (
        <CaseStudiesDisclosure gridId={gridId} firstAdditionalId={firstAdditionalId} />
      )}
    </div>
  );
}
