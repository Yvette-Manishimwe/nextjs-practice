import { getStory } from "@/app/lib/api";

export default async function StoryPage({params,}: {
  params: Promise<{ id: string }>;}) {
  const { id } = await params;
  const story = await getStory(id);

  return (
    <div className="p-4">
      <h1 className="text-xl">{story.authorName}</h1>
      <p>{story.content}</p>
    </div>
  );
}