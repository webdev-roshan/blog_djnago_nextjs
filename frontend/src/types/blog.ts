export interface Comment {
  id: number;
  comment: string;
  author: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

export interface Blog {
  id: number;
  title: string;
  description: string;
  banner: string;
  author: number;
  author_name: string;
  comments: Comment[];
  created_at: string;
  updated_at: string;
}

export interface CreateBlogData {
  title: string;
  description: string;
  banner: string;
}

export interface UpdateBlogData {
  title?: string;
  description?: string;
  banner?: string;
}

export interface CreateCommentData {
  comment: string;
}

export interface BlogsResponse {
  results: Blog[];
  count: number;
  next: string | null;
  previous: string | null;
}