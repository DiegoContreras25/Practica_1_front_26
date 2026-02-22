import type { Lesson, LessonApiResponse } from "../types/lesson";

const BASE_URL = import.meta.env.VITE_API_URL ?? "https://lessons-api.vercel.app/";

export async function fetchRandomLesson(signal?: AbortSignal): Promise<Lesson> {
  const res = await fetch(BASE_URL, { signal });
  if (!res.ok) throw new Error(`API error: ${res.status}`);

  const data = (await res.json()) as LessonApiResponse;

  const raw = String(data?.wisdom ?? "").trim();

  // Formato típico: "156. texto..."
  const match = raw.match(/^(\d+)\.\s*(.*)$/);
  if (match) {
    return { id: Number(match[1]), text: match[2] };
  }

  return { id: null, text: raw };
}