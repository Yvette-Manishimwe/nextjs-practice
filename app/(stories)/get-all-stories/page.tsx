import { getStories } from "@/app/lib/api";
import Link from "next/link";

export default async function StoriesPage() {
  const stories = await getStories();

  return (
    <div className="p-4">
      <h1 className="text-2xl">All Stories</h1>

      <Link href="/create-story" className="text-blue-500">
        Create Story
      </Link>

      <ul className="mt-4">
        {stories.map((story) => (
          <li key={story.id} className="border p-2 mb-2">
            <p>{story.authorName}</p>
            <Link href={`/${story.id}/getById`} className="text-blue-500">
              View
            </Link>
            <Link
              href={`/${story.id}/update`}
              className="bg-green-500 text-white px-2 py-1 rounded"
            >
              Edit
            </Link>
            <Link
              href={`/${story.id}/delete`}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
