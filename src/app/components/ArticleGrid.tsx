"use client";

import { useState } from "react";
import { BlogPost } from "@/types/blog";
import { filterBlogs } from "@/lib/filter";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ArticleCard from "./ArticleCard";

export default function ArticleGrid({ blogs }: { blogs: BlogPost[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(blogs.map((b) => b.category))];
  const filtered = filterBlogs(blogs, search, category);

  return (
    <section className="container mx-auto px-4">
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter
        categories={categories}
        active={category}
        onChange={setCategory}
      />

      <p className="my-4 text-sm">
        {filtered.length} result(s) found
      </p>

      {filtered.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((blog) => (
            <ArticleCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </section>
  );
}
