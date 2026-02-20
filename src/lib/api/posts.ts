import { getBackendUrl } from "@/lib/api";
import type { PostApiResponse, PostsApiResponse } from "@/types";

export async function getPosts(): Promise<PostsApiResponse> {
  const res = await fetch(getBackendUrl("api/posts"), {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export async function getPost(id: string): Promise<PostApiResponse> {
  const res = await fetch(getBackendUrl(`api/posts/${id}`));
  if (!res.ok) throw new Error("Failed to fetch post");
  return res.json();
}