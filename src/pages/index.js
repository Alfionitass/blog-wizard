import { useMemo } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import defaultPosts from "../data/posts.json";
import { useFormContext } from "@/context/FormContext";
import { slugify, convertDate } from "@/utils/utils";

export const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export default function Home() {
  const { postItems } = useFormContext();

  const allPosts = useMemo(() => {
  if (!Array.isArray(postItems) || postItems.length === 0) {
    return defaultPosts;
  }

  const mergedPosts = [
    ...defaultPosts,
    ...postItems
  ];

  return mergedPosts;
}, [postItems]);

  const items = allPosts.map((p) => ({
    ...p,
    slug: slugify(p.blogMetadata.title),
  }));

  return (
    <div className={`${poppins.className} min-h-screen dark:bg-black `}>
      <div className="flex justify-end my-4 mx-6">
        <button className="px-6 py-4 rounded-xl bg-white font-semibold shadow-lg hover:shadow-xl transform hover:translate-y-1">
          <Link href="/blog">Submit New Post</Link>
        </button>
      </div>
      <div className="max-w-5xl mx-auto py-6 px-4">
        <h5 className="mb-8 text-center">Blog list</h5>
        {allPosts ? (
          items.map((post) => (
            <div
              key={post.slug}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 p-8 mb-8"
            >
              <div className="mb-4">
                <h6 className="mb-4">{post.blogMetadata.title}</h6>
                <p className="font-medium">
                  Date posted:{" "}
                  <span className="font-normal">{convertDate(post.date)}</span>
                </p>
                <p className="font-medium">
                  Author:{" "}
                  <span className="font-normal">
                    {post.blogMetadata.authorName}
                  </span>
                </p>
                <p className="font-medium">
                  Category:{" "}
                  <span className="font-normal">
                    {post.blogSummaryAndCategory.category}
                  </span>
                </p>
                <p className="font-medium">
                  Summary:{" "}
                  <span className="font-normal">
                    {post.blogSummaryAndCategory.summary}
                  </span>
                </p>
              </div>
              <button className="flex items-center px-6 py-4 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-400 text-white font-semibold hover:bg-indigo-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:translate-y-1">
                <Link href={`/posts/${post.slug}`}>See post details</Link>
              </button>
            </div>
          ))
        ) : (
          <h6>There is no post yet</h6>
        )}
      </div>
    </div>
  );
}
