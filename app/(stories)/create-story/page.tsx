"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createStory } from "@/app/lib/api";

export default function CreateStoryPage() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createStory({ authorName, content });

    router.push("/get-all-stories");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3">
      <input
        placeholder="Author Name"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        className="border p-2"
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2"
      />

      <button className="bg-blue-500 text-white p-2">
        Create
      </button>
    </form>
  );
}