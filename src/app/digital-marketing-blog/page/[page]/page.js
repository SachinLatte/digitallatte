import ContactSection from "@/app/components/common/ContactSection";
import BlogGrid from "@/app/components/blog/BlogGrid";
import { getBlogPosts } from "@/lib/blogs";
import { constructMetadata } from "@/utils/seo";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return [
    { page: "1" },
    { page: "2" },
    { page: "3" },
    { page: "4" },
    { page: "5" },
    { page: "6" },
    { page: "7" },
  ];
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  return constructMetadata({
    title: `Best Digital Marketing Blog - Page ${page} | Social Media Review | India`,
    description:
      "Stay updated with the latest in social media, search engine optimization, web design trends, and digital strategies from Digital Latte.",
    url: `/digital-marketing-blog/page/${page}/`,
  });
}

export default async function PaginatedBlogPage({ params }) {
  const { page } = await params;
  const posts = await getBlogPosts({ status: "published" }).catch((error) => {
    console.error("[PaginatedBlogPage] Unable to load published posts:", error);
    return null;
  });

  return (
    <main className="flex-grow flex flex-col w-full font-sans">
      <BlogGrid posts={posts} pageParam={page} />
      <ContactSection 
        title="Share Your Story"
        subtitle="Want to discuss digital trends or collaborate on a guest insight? Get in touch."
        theme="dark"
      />
    </main>
  );
}
