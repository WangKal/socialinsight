import { supabase } from "@/intergrations/supabase/client";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  publishedAt: string;
  readTime: string;
  readTimeMinutes: number;
  intro: string;
  sections: BlogSection[];
  status: "draft" | "published";
  featured: boolean;
  coverImageUrl: string;
};

type BlogPostRow = {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  published_at: string;
  read_time_minutes: number;
  intro: string;
  sections: BlogSection[] | null;
  status: "draft" | "published";
  featured: boolean;
  cover_image_url: string | null;
};

export type BlogPostInput = Omit<BlogPost, "id" | "date" | "readTime">;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

const mapPost = (post: BlogPostRow): BlogPost => ({
  id: post.id,
  slug: post.slug,
  category: post.category,
  title: post.title,
  excerpt: post.excerpt,
  date: formatDate(post.published_at),
  publishedAt: post.published_at,
  readTime: `${post.read_time_minutes} min read`,
  readTimeMinutes: post.read_time_minutes,
  intro: post.intro,
  sections: Array.isArray(post.sections) ? post.sections : [],
  status: post.status,
  featured: post.featured,
  coverImageUrl: post.cover_image_url ?? "",
});

const selectFields =
  "id, slug, category, title, excerpt, published_at, read_time_minutes, intro, sections, status, featured, cover_image_url";

export async function getPublishedBlogPosts() {
  const { data, error } = await supabase
    .from("blog_posts")
    .select(selectFields)
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false });

  if (error) throw error;
  return (data as BlogPostRow[]).map(mapPost);
}

export async function getAdminBlogPosts() {
  const { data, error } = await supabase
    .from("blog_posts")
    .select(selectFields)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return (data as BlogPostRow[]).map(mapPost);
}

export async function saveBlogPost(post: BlogPostInput, id?: string) {
  const payload = {
    slug: post.slug,
    category: post.category,
    title: post.title,
    excerpt: post.excerpt,
    published_at: post.publishedAt,
    read_time_minutes: post.readTimeMinutes,
    intro: post.intro,
    sections: post.sections,
    status: post.status,
    featured: post.featured,
    cover_image_url: post.coverImageUrl || null,
    updated_at: new Date().toISOString(),
  };

  if (post.featured) {
    const { error } = await supabase
      .from("blog_posts")
      .update({ featured: false })
      .neq("id", id ?? "00000000-0000-0000-0000-000000000000");
    if (error) throw error;
  }

  const query = id
    ? supabase.from("blog_posts").update(payload).eq("id", id)
    : supabase.from("blog_posts").insert(payload);
  const { error } = await query;
  if (error) throw error;
}

export async function deleteBlogPost(id: string) {
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) throw error;
}

export async function uploadBlogCover(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from("blog-covers")
    .upload(path, file, { cacheControl: "3600", upsert: false });

  if (error) throw error;
  return supabase.storage.from("blog-covers").getPublicUrl(path).data.publicUrl;
}
