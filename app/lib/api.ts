import { CreateStoryDTO, Story } from "../type/story";

const BASE_URL = "https://student-management-system-backend.up.railway.app/api/stories";

// GET all
export const getStories = async (): Promise<Story[]> => {
  const res = await fetch(BASE_URL);
  return res.json();
};

// GET one
export const getStory = async (id: string): Promise<Story> => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};

// POST
export const createStory = async (data: CreateStoryDTO): Promise<Story> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// PUT
export const updateStory = async (id: string, data: CreateStoryDTO): Promise<Story> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// DELETE
export const deleteStory = async (id: string) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};