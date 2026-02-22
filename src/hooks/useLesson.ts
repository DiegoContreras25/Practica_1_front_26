import { useCallback, useEffect, useRef, useState } from "react";
import { fetchRandomLesson } from "../api/lesson";
import type { Lesson } from "../types/lesson";

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min; // inclusive

export function useLesson() {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // ahora significa "busy" (prefetch + animación)
  const [error, setError] = useState<string>("");

  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    setError("");
    setLoading(true);

    // cancela animación / peticiones anteriores
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const count = randomInt(5, 10);

      // Prefetch en paralelo para que la animación sea fluida
      const results = await Promise.allSettled(
        Array.from({ length: count }, () => fetchRandomLesson(controller.signal))
      );

      if (controller.signal.aborted) return;

      const lessons = results
        .filter((r): r is PromiseFulfilledResult<Lesson> => r.status === "fulfilled")
        .map((r) => r.value);

      if (lessons.length === 0) throw new Error("No se pudieron cargar lecciones.");

      // Recorre cada lesson 0.5s (menos la última)
      for (let i = 0; i < lessons.length; i++) {
        if (controller.signal.aborted) return;
        setLesson(lessons[i]);
        if (i !== lessons.length - 1) await delay(500);
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      const msg = e instanceof Error ? e.message : "Error cargando lección";
      setError(msg);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    return () => abortRef.current?.abort();
  }, [load]);

  return { lesson, loading, error, load };
}