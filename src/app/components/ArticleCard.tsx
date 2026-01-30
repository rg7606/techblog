"use client";

import { useState } from "react";
import Image from "next/image";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/formatDate";
import ArticleModal from "./ArticleModal";

export default function ArticleCard({ blog }: { blog: BlogPost }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article
        className="bg-white rounded shadow cursor-pointer"
        onClick={() => setOpen(true)}
        tabIndex={0}
      >
        <Image
          src={blog.photo_url}
          alt={`Cover image for ${blog.title}`}
          width={400}
          height={250}
          className="rounded-t"
        />
        <div className="p-4">
          <h2 className="font-bold">{blog.title}</h2>
          <time className="text-sm text-gray-500">
            {formatDate(blog.created_at)}
          </time>
        </div>
      </article>

      {open && <ArticleModal blog={blog} onClose={() => setOpen(false)} />}
    </>
  );
}
