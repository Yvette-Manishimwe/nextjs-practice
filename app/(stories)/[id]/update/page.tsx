"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getStory, updateStory } from "@/app/lib/api";

export default function EditStoryPage() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();
    const params = useParams();// use params return something like id = string/undefined          
  const id = params?.id as string;  

  useEffect(() => {
    const loadStory = async () => {
      if (!id) return;
      const story = await getStory(id);
      setAuthorName(story.authorName);
      setContent(story.content);
    };

    loadStory();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    await updateStory(id, { authorName, content });

    router.push(`/${id}/getById`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3">
      <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <button className="bg-green-500 text-white p-2">Update</button>
    </form>
  );
}