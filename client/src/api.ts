
import type { ProjectItem } from "./types";

// API base URL
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

// GET: Load all items
export async function loadItems(): Promise<ProjectItem[]> {
  const response = await fetch(`${API_URL}/api/items`);

  if (!response.ok) {
    throw new Error(`Unable to load data: ${response.status}`);
  }

  return response.json() as Promise<ProjectItem[]>;
}

// POST: Create a new item
export async function createItem(
  item: Omit<ProjectItem, "id">
): Promise<ProjectItem> {
  const response = await fetch(`${API_URL}/api/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  });

  if (!response.ok) {
    throw new Error(`Unable to create item: ${response.status}`);
  }

  return response.json() as Promise<ProjectItem>;
}
