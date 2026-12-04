import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Calendar,
  Clock3,
  Edit3,
  Eye,
  FileText,
  Image as ImageIcon,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  BlogPost,
  BlogPostInput,
  deleteBlogPost,
  getAdminBlogPosts,
  saveBlogPost,
  uploadBlogCover,
} from "@/services/blog";

const emptyPost = (): BlogPostInput => ({
  slug: "",
  category: "Audience Intelligence",
  title: "",
  excerpt: "",
  publishedAt: new Date().toISOString(),
  readTimeMinutes: 5,
  intro: "",
  sections: [{ heading: "", paragraphs: [""] }],
  status: "draft",
  featured: false,
  coverImageUrl: "",
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

export function AdminBlogManagement() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogPostInput | null>(null);
  const [search, setSearch] = useState("");
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ["admin-blog-posts"],
    queryFn: getAdminBlogPosts,
  });

  const visiblePosts = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return posts;
    return posts.filter((post) =>
      [post.title, post.category, post.status].some((value) =>
        value.toLowerCase().includes(needle),
      ),
    );
  }, [posts, search]);

  const saveMutation = useMutation({
    mutationFn: ({ post, id }: { post: BlogPostInput; id?: string }) =>
      saveBlogPost(post, id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] }),
        queryClient.invalidateQueries({ queryKey: ["blog-posts"] }),
      ]);
      toast.success(editingId ? "Insight updated" : "Insight created");
      setForm(null);
      setEditingId(null);
    },
    onError: (mutationError) => toast.error(errorMessage(mutationError)),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBlogPost,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] }),
        queryClient.invalidateQueries({ queryKey: ["blog-posts"] }),
      ]);
      toast.success("Insight deleted");
    },
    onError: (mutationError) => toast.error(errorMessage(mutationError)),
  });

  const startEditing = (post: BlogPost) => {
    setEditingId(post.id);
    setForm({
      slug: post.slug,
      category: post.category,
      title: post.title,
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      readTimeMinutes: post.readTimeMinutes,
      intro: post.intro,
      sections: post.sections,
      status: post.status,
      featured: post.featured,
      coverImageUrl: post.coverImageUrl,
    });
  };

  const updateSection = (
    sectionIndex: number,
    field: "heading" | "paragraphs",
    value: string,
  ) => {
    if (!form) return;
    const sections = form.sections.map((section, index) =>
      index === sectionIndex
        ? {
            ...section,
            [field]:
              field === "paragraphs"
                ? value.split(/\n\s*\n/).filter((paragraph) => paragraph.trim())
                : value,
          }
        : section,
    );
    setForm({ ...form, sections });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form) return;
    if (!form.sections.length || form.sections.some((section) => !section.heading.trim())) {
      toast.error("Add a heading to every article section.");
      return;
    }
    saveMutation.mutate({ post: form, id: editingId ?? undefined });
  };

  const handleCoverUpload = async (file?: File) => {
    if (!file || !form) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Cover images must be 5 MB or smaller.");
      return;
    }

    setIsUploadingCover(true);
    try {
      const coverImageUrl = await uploadBlogCover(file);
      setForm((current) => current ? { ...current, coverImageUrl } : current);
      toast.success("Cover image uploaded");
    } catch (uploadError) {
      toast.error(errorMessage(uploadError));
    } finally {
      setIsUploadingCover(false);
    }
  };

  if (form) {
    return (
      <form onSubmit={submit} className="overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="flex flex-col gap-5 border-b border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              type="button"
              onClick={() => { setForm(null); setEditingId(null); }}
              className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#777] hover:text-[#C2622A]"
            >
              <ArrowLeft className="h-4 w-4" />
              All insights
            </button>
            <h2 className="text-2xl font-bold text-[#222]">
              {editingId ? "Edit insight" : "Create a new insight"}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setForm({ ...form, status: form.status === "draft" ? "published" : "draft" })}
            >
              {form.status === "published" ? "Set as draft" : "Publish"}
            </Button>
            <Button type="submit" disabled={saveMutation.isPending} className="gap-2 bg-[#C2622A] hover:bg-[#A94F22]">
              <Save className="h-4 w-4" />
              {saveMutation.isPending ? "Saving…" : "Save insight"}
            </Button>
          </div>
        </div>

        <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:p-8">
          <div className="space-y-7">
            <div className="space-y-2">
              <Label htmlFor="post-title">Title</Label>
              <Input
                id="post-title"
                required
                value={form.title}
                onChange={(event) => {
                  const title = event.target.value;
                  setForm({ ...form, title, slug: editingId ? form.slug : slugify(title) });
                }}
                className="h-12 text-lg font-semibold"
                placeholder="The question this insight will answer"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-excerpt">Card summary</Label>
              <Textarea
                id="post-excerpt"
                required
                value={form.excerpt}
                onChange={(event) => setForm({ ...form, excerpt: event.target.value })}
                rows={3}
                placeholder="A concise preview for the Insights page"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-intro">Article introduction</Label>
              <Textarea
                id="post-intro"
                required
                value={form.intro}
                onChange={(event) => setForm({ ...form, intro: event.target.value })}
                rows={4}
                placeholder="Open with the central idea and why it matters"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#222]">Article sections</h3>
                  <p className="mt-1 text-xs text-[#777]">Separate paragraphs with a blank line.</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setForm({ ...form, sections: [...form.sections, { heading: "", paragraphs: [""] }] })
                  }
                  className="gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add section
                </Button>
              </div>
              {form.sections.map((section, index) => (
                <div key={index} className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C2622A]">
                      Section {index + 1}
                    </span>
                    {form.sections.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove section ${index + 1}`}
                        onClick={() =>
                          setForm({ ...form, sections: form.sections.filter((_, itemIndex) => itemIndex !== index) })
                        }
                        className="rounded-lg p-1.5 text-[#999] hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <Input
                    required
                    value={section.heading}
                    onChange={(event) => updateSection(index, "heading", event.target.value)}
                    placeholder="Section heading"
                    className="mb-3 bg-white font-semibold"
                  />
                  <Textarea
                    required
                    value={section.paragraphs.join("\n\n")}
                    onChange={(event) => updateSection(index, "paragraphs", event.target.value)}
                    placeholder="Section paragraphs"
                    rows={6}
                    className="bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-[#E5E5E5] p-5">
              <h3 className="font-bold text-[#222]">Cover image</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#777]">
                Recommended: 1600 × 900 pixels, JPG, PNG or WebP.
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]">
                {form.coverImageUrl ? (
                  <img
                    src={form.coverImageUrl}
                    alt=""
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center text-[#999]">
                    <ImageIcon className="h-8 w-8" />
                    <span className="mt-2 text-xs font-medium">No cover selected</span>
                  </div>
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <Label
                  htmlFor="post-cover"
                  className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#222] px-3 text-xs font-semibold text-white hover:bg-[#333]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {isUploadingCover ? "Uploading…" : form.coverImageUrl ? "Replace image" : "Upload image"}
                </Label>
                <input
                  id="post-cover"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={isUploadingCover}
                  onChange={(event) => {
                    void handleCoverUpload(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                  className="sr-only"
                />
                {form.coverImageUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setForm({ ...form, coverImageUrl: "" })}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E5E5] p-5">
              <h3 className="mb-5 font-bold text-[#222]">Publishing</h3>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="post-category">Category</Label>
                  <Input id="post-category" required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-slug">URL slug</Label>
                  <Input id="post-slug" required value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-date">Publish date</Label>
                  <Input
                    id="post-date"
                    type="date"
                    required
                    value={form.publishedAt.slice(0, 10)}
                    onChange={(event) => setForm({ ...form, publishedAt: new Date(`${event.target.value}T12:00:00Z`).toISOString() })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-read-time">Reading time (minutes)</Label>
                  <Input
                    id="post-read-time"
                    type="number"
                    min={1}
                    required
                    value={form.readTimeMinutes}
                    onChange={(event) => setForm({ ...form, readTimeMinutes: Number(event.target.value) })}
                  />
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl bg-[#F7F7F7] p-4">
                  <div>
                    <Label htmlFor="post-featured" className="font-semibold">Featured article</Label>
                    <p className="mt-1 text-xs leading-relaxed text-[#777]">Places this insight at the top of the public page.</p>
                  </div>
                  <Switch id="post-featured" checked={form.featured} onCheckedChange={(featured) => setForm({ ...form, featured })} />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </form>
    );
  }

  return (
    <section className="space-y-6" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <div className="flex flex-col gap-5 rounded-3xl bg-[#222] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E8835A]">
            <Sparkles className="h-4 w-4" />
            Editorial workspace
          </div>
          <h2 className="text-3xl font-bold">Insights</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
            Create and publish perspectives for the public-facing Insights page.
          </p>
        </div>
        <Button onClick={() => { setEditingId(null); setForm(emptyPost()); }} className="gap-2 bg-[#C2622A] hover:bg-[#A94F22]">
          <Plus className="h-4 w-4" />
          New insight
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total articles", value: posts.length, icon: FileText },
          { label: "Published", value: posts.filter((post) => post.status === "published").length, icon: Eye },
          { label: "Drafts", value: posts.filter((post) => post.status === "draft").length, icon: Edit3 },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#777]">{label}</p>
              <Icon className="h-5 w-5 text-[#C2622A]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#222]">{value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E5E5E5] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-[#222]">All insights</h3>
            <p className="mt-1 text-xs text-[#777]">Draft and published editorial content.</p>
          </div>
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search insights…" className="sm:max-w-xs" />
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-[#777]">Loading insights…</div>
        ) : error ? (
          <div className="m-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            The blog database is not available yet. Apply the included Supabase migration, then refresh this page.
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <FileText className="mx-auto h-10 w-10 text-[#C9C9C9]" />
            <h3 className="mt-4 font-bold text-[#222]">{search ? "No matching insights" : "No insights yet"}</h3>
            <p className="mt-2 text-sm text-[#777]">{search ? "Try a different search." : "Create your first article to get started."}</p>
          </div>
        ) : (
          <div className="divide-y divide-[#EDEDED]">
            {visiblePosts.map((post) => (
              <article key={post.id} className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#FAFAFA] md:flex-row md:items-center">
                {post.coverImageUrl ? (
                  <img src={post.coverImageUrl} alt="" className="h-12 w-16 shrink-0 rounded-xl object-cover" />
                ) : (
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${post.featured ? "bg-[#C2622A] text-white" : "bg-[#F3E9E3] text-[#C2622A]"}`}>
                    {post.featured ? <Sparkles className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${post.status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {post.status}
                    </span>
                    <span className="text-xs font-semibold text-[#C2622A]">{post.category}</span>
                  </div>
                  <h4 className="mt-2 truncate font-bold text-[#222]">{post.title}</h4>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#888]">
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{post.date}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {post.status === "published" && (
                    <Button asChild variant="outline" size="sm"><a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer">View</a></Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => startEditing(post)} className="gap-2">
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Delete ${post.title}`}
                    onClick={() => {
                      if (window.confirm(`Delete “${post.title}”? This cannot be undone.`)) deleteMutation.mutate(post.id);
                    }}
                    className="text-[#999] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
