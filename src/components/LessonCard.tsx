import type { MouseEvent, KeyboardEvent } from "react";
import type { Lesson } from "../types/lesson";

type LessonCardProps = {
  lesson: Lesson | null;
  loading: boolean;
  error: string;
  onNew: () => void;
  onCopy: () => void;
  onTweet: () => void;
  onFacebook: () => void;
};

export default function LessonCard({
  lesson,
  loading,
  error,
  onNew,
  onCopy,
  onTweet,
  onFacebook,
}: LessonCardProps) {
  const handleCardClick = (e: MouseEvent<HTMLElement>) => {
    const el = e.target as HTMLElement;
    if (el.closest("button, a")) return; // no recargar si clicas controles
    if (!loading) onNew();
  };

  const handleKey = (e: KeyboardEvent<HTMLElement>) => {
    if ((e.key === "Enter" || e.key === " ") && !loading) onNew();
  };

  return (
    <section
      className="card"
      onClick={handleCardClick}
      onKeyDown={handleKey}
      role="button"
      tabIndex={0}
      aria-label="Reload lesson"
    >
      <div className="cardInner">
        <div className="lessonHeader">
          <span className="lessonLabel">Lesson</span>
          <span className="lessonNumber">{lesson?.id ? `#${lesson.id}` : "#—"}</span>
        </div>

        <div className="lessonBody" aria-busy={loading ? "true" : "false"}>
  {!lesson && loading && <p className="muted">Analyzing…</p>}

  {error && !loading && <p className="error">{error}</p>}

  {!!lesson?.text && !error && <p className="lessonText">{lesson.text}</p>}
</div>

        <div className="actions">
          <button className="btn primary" onClick={onNew} disabled={loading}>
            New lesson
          </button>
          <button className="btn" onClick={onCopy} disabled={loading || !lesson?.text}>
            Copy
          </button>
          <button className="btn" onClick={onTweet} disabled={loading || !lesson?.text}>
            Tweet
          </button>
          <button className="btn" onClick={onFacebook} disabled={loading || !lesson?.text}>
            Facebook
          </button>
        </div>

        <p className="hint muted">Tip: click the purple card to get a new lesson.</p>
      </div>
    </section>
  );
}