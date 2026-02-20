import { getPost } from "@/lib/api/posts";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/api/posts";

export const revalidate = 10;

export async function generateStaticParams() {
    const posts = await getPosts();
   
    return posts.data.map((post) => ({
      id: post.id,
    }))
  }
   
export default async function PostPage(props: PageProps<"/posts/[id]">) {
    const { id } = await props.params;
    const {data:post} = await getPost(id);
    if (!post) {
        notFound();
    }
    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
            <p>{post.excerpt}</p>

        </div>
    );
}