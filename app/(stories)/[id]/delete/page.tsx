"use client";

import { deleteStory } from "@/app/lib/api";
import { useParams, useRouter } from "next/navigation";

export default function DeleteButton() {
  const router = useRouter();
  const params = useParams();// use params return something like id = string/undefined          
  const id = params?.id as string; 


  const handleDelete = async () => {
    if (!id) return;
    await deleteStory(id);
    router.push("/get-all-stories");
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 text-white p-2"
    >
      Delete
    </button>
  );
}