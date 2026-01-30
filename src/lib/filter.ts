import { BlogPost } from "@/types/blog";

export function filterBlogs(
  blogs: BlogPost[],
  search: string,
  category: string
) {
  const query = search.toLowerCase();

  return blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(query) ||
      blog.description.toLowerCase().includes(query) ||
      blog.content_text.toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });
}
