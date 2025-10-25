import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import defaultPosts from "../../data/posts.json";
import { poppins } from "..";
import { useFormContext } from "@/context/FormContext";
import { slugify, convertDate } from "@/utils/utils";

export default function PostDetails() {
  const router = useRouter();
  const { slug } = router.query;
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

  const post = useMemo(() => {
    if (!slug) return null;
    return allPosts.find(
      (p) => slugify(p.blogMetadata.title) === slug
    );
  }, [slug, allPosts]);

  if (!post) return <h5 className="text-center mt-10">Post not found.</h5>;

  return (
    <div className={`${poppins.className} min-h-screen`}>
      <div className="max-w-5xl flex items-center flex-col mx-auto py-6 px-4">
        <h5 className="mb-2">{post.blogMetadata.title}</h5>
        <div className="flex gap-10 mb-8">
          <p className="text-sm font-medium">
            Author: {post.blogMetadata.authorName}
          </p>
          <p className="text-sm font-medium">Date posted: {convertDate(post.date)}</p>
        </div>
        <div className="block">
          <h6 className="mb-2">Summary</h6>
          <p className="mb-6" style={{ whiteSpace: 'pre-wrap' }}>{post.blogSummaryAndCategory.summary}</p>
          <h6 className="mb-2">Content</h6>
          <p className="mb-6" style={{ whiteSpace: 'pre-wrap' }}>{post.blogContent.content}</p>
          <p className="font-semibold">
            Category:{" "}
            <span className="font-normal">
              {post.blogSummaryAndCategory.category}
            </span>
          </p>
        </div>
      </div>
      <div className="flex justify-start my-4 mx-6">
        <p className="underline">
          <Link href="/">{`<< Back to Homepage`}</Link>
        </p>
      </div>
    </div>
  );
}
