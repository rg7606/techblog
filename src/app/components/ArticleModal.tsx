"use client";

import { useEffect } from "react";
import { BlogPost } from "@/types/blog";

export default function ArticleModal({
  blog,
  onClose,
}: {
  blog: BlogPost;
  onClose: () => void;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-2xl p-6 rounded"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className="float-right" onClick={onClose}>
          ✕
        </button>
        <h2 className="text-2xl font-bold">{blog.title}</h2>
        <div
          className="mt-4 prose"
          dangerouslySetInnerHTML={{ __html: blog.content_html }}
        />
      </div>
    </div>
  );
}
