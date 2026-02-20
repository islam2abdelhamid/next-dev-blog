import Link from "next/link";
import { getPosts } from "@/lib/api/posts";
import { formatDate } from "@/lib/utils";



export default async function HomePage() {
  const { data } = await getPosts();
  const publicPosts = data.filter((post) => post.isPublished);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Latest Posts
        </h1>
        <p className="text-sm text-slate-600 sm:text-base">
          Read recent articles from the dev.to Blog community.
        </p>
      </div>

      <div className="space-y-4">
        {publicPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            </div>

            <h2 className="text-lg font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {post.excerpt ?? post.content.slice(0, 160).trim().replace(/\s+/g, " ")}
              {!post.excerpt && post.content.length > 160 ? "…" : ""}
            </p>

            <Link
              href={`/posts/${post.slug}`}
              className="mt-4 inline-block text-sm font-medium text-blue-700 transition-colors hover:text-blue-800"
            >
              Read more
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
