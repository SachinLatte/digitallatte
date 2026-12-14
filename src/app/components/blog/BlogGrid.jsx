import { getAssetPath } from "../../../utils/assetPath";
import Link from "next/link";
import Image from "next/image";
import { LuChevronRight } from "react-icons/lu";

const postsPerPage = 6;
const listingPath = "/digital-marketing-blog/";

function getPageHref(page) {
  if (page <= 1) return `${listingPath}#blog-posts`;
  return `${listingPath}page/${page}/#blog-posts`;
}

export default function BlogGrid({ posts, pageParam }) {
  const totalPages = Math.max(1, Math.ceil((posts?.length ?? 0) / postsPerPage));
  const requestedPage = typeof pageParam === "string" && /^[1-9]\d*$/.test(pageParam) ? Number(pageParam) : 1;
  const currentPage = Math.min(requestedPage, totalPages);
  const currentPosts = posts?.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage) ?? [];

  // Generates page number sequence with optional truncation dots
  const getPageNumbers = () => {
    const pageNumbers = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pageNumbers.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pageNumbers.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }
    return pageNumbers;
  };

  return (
    <div className="w-full flex flex-col font-sans bg-white select-none">
      {/* 1. Hero Banner Section (Matches who-we-are style, height, and typography) */}
      <section
        className="relative w-full h-[773px] w1281:h-[680px] w1025:h-[555px] w769:h-auto w769:py-16 w501:py-12 bg-[#ececec] bg-[image:var(--blog-hero-image)] bg-size-[45%] bg-no-repeat bg-right w769:bg-none flex items-center"
        style={{
          "--blog-hero-image": `url('${getAssetPath("/img/blog/bog-main-bg.webp")}')`,
        }}
      >
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto relative z-10">
          {/* Mobile Image (Visible only on mobile/tablet) */}
          <div className="hidden w769:block w-full mb-8">
            <Image
              src={getAssetPath("/img/blog/blog-mobile.webp")}
              alt="What's Fresh - Digital Marketing, SEO and Social Media Blog by Digital Latte"
              width={350}
              height={350}
              className="w-[60%] w501:w-[75%] mx-auto object-contain"
            />
          </div>

          <div className="max-w-2xl text-left w769:text-center w769:mx-auto select-none">
            <h1 className="text-[65px] w1601:text-[60px] w1281:text-[55px] w1025:text-[40px] w769:text-[32px] w480:text-[26px] text-[#181414] uppercase leading-[1.25] tracking-[2px] font-light">
              <strong className="font-bold">What&apos;s</strong> Fresh
            </h1>
            <p className="text-[22px] w1440:text-[18px] w1025:text-[16px] w480:text-[14px] text-[#222222] font-light leading-[1.65] mt-6 w480:mt-3">
              Change is constant and digital marketing is no exception. <br className="hidden md:block" /> Update yourself with the latest Digital Marketing News, <br className="hidden md:block" /> SEO & Social Media Insights, Analysis & Opinions.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Blog Posts Grid & Heading (Matches custom width container and reference typography) */}
      <section id="blog-posts" aria-labelledby="blog-posts-heading" className="scroll-mt-20 py-20 bg-white text-[#16110f]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto">
          {/* Section Heading (Matches live reference avantgrade uppercase style) */}
          <div className="text-center mb-16 select-none">
            <h2 id="blog-posts-heading" className="text-[45px] w1281:text-[38px] w769:text-[28px] w480:text-[24px] font-sans font-light uppercase tracking-[4px] text-[#16110f] leading-none mb-6">
              <strong className="font-bold">DIGITAL</strong> MARKETING BLOG
            </h2>
            <p className="text-[22px] w1281:text-[18px] w769:text-[16px] text-[#222222] font-light leading-[36px] w769:leading-[28px] max-w-[900px] mx-auto">
              From industry trends to best practices, the blog covers all the information you need to stay on top of digital marketing spectrum.
            </p>
          </div>

          {/* Grid of Posts (.main_blog matching reference styles) */}
          {currentPosts.length === 0 ? (
            <div className="text-center text-neutral-600">
              <p>{posts === null ? "The blog posts could not be loaded." : "No blog posts have been published yet."}</p>
              {posts === null && (
                <form action={getAssetPath(listingPath)} method="get" className="mt-4">
                  <button type="submit" className="cursor-pointer font-semibold underline">
                    Try again
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-3 w1101:grid-cols-2 w769:grid-cols-1 gap-[50px] w769:gap-8">
              {currentPosts.map((post) => (
                <div
                  key={post.slug}
                  className="bg-white border border-[#cccccc] overflow-visible flex flex-col justify-between text-left group transition-all duration-500 hover:bg-[#ff9000] cursor-pointer"
                >
                  <Link href={`${listingPath}${encodeURIComponent(post.slug)}`} prefetch={false} className="flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a85000]">
                    {/* Image Section */}
                    <div className="relative w-full aspect-square bg-neutral-50 overflow-hidden">
                      <Image
                        src={getAssetPath(post.image || "/img/og-img.png")}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Details Section (.details with overlapping .blog-date) */}
                    <div className="relative pt-[90px] px-[25px] pb-[25px] w769:pt-[75px] flex-grow flex flex-col justify-between">
                      {/* Overlapping Date Badge (.blog-date: 100x100, top: -50px, left: 25px) */}
                      <div className="absolute -top-[50px] left-[25px] bg-[#ff9000] border border-transparent group-hover:border-white transition-colors duration-500 w-[100px] h-[100px] w769:w-[90px] w769:h-[90px] pt-[10px] w769:pt-[6px] text-center text-white select-none z-10">
                        <span className="block text-[45px] w769:text-[40px] font-sans font-black leading-[50px] m-0 text-white">
                          {post.day}
                        </span>
                        <p className="text-[16px] font-sans text-center text-white m-0 uppercase tracking-wide">
                          {post.month}
                        </p>
                      </div>

                      <div>
                        {/* Title (h4: 18px, uppercase, letter-spacing 3px, turns white on hover) */}
                        <h3 className="text-[18px] leading-[28px] font-sans font-semibold uppercase tracking-[3px] text-[#16110f] group-hover:text-white transition-colors duration-500 break-words">
                          {post.title}
                        </h3>

                        {/* Excerpt (p: 16px, line-height 25px, turns white on hover) */}
                        <p className="text-[#222222] group-hover:text-white text-[16px] leading-[25px] font-sans font-light mt-[15px] transition-colors duration-500 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* 3. Pagination Controls (.listing-pagination: right-aligned) */}
          {totalPages > 1 && (
            <div className="flex justify-end items-center mt-[50px] select-none font-sans text-[15px]">
              <nav className="flex items-center gap-2" aria-label="Posts pagination">
                {getPageNumbers().map((page, index) => {
                  if (page === "...") {
                    return (
                      <span key={`dots-${index}`} className="px-[13px] py-[8px] text-[#4b545a] select-none">
                        &hellip;
                      </span>
                    );
                  }
                  return (
                    <Link
                      key={page}
                      href={getPageHref(page)}
                      prefetch={false}
                      aria-current={currentPage === page ? "page" : undefined}
                      aria-label={`Page ${page}`}
                      className={`px-[13px] py-[8px] transition-colors duration-200 cursor-pointer ${
                        currentPage === page
                          ? "text-[#ff9000] font-bold"
                          : "text-[#4b545a] hover:text-[#ff9000]"
                      }`}
                    >
                      {page}
                    </Link>
                  );
                })}

                {/* Next arrow icon */}
                {currentPage < totalPages && (
                  <Link
                    href={getPageHref(currentPage + 1)}
                    prefetch={false}
                    className="px-[13px] py-[8px] text-[#ff9000] hover:text-[#e07f2a] transition duration-200 cursor-pointer flex items-center justify-center"
                    aria-label="Next page"
                  >
                    <LuChevronRight className="w-5 h-5 stroke-[2.5px]" />
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
