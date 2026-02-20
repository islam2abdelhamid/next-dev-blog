export type PublicPost = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PostsApiResponse = {
  success: boolean;
  data: PublicPost[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};


export type PostApiResponse = {
  success: boolean;
  data: PublicPost;
};