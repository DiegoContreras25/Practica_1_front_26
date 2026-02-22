import LessonCard from "./components/LessonCard";
import { useLesson } from "./hooks/useLesson";

export default function App() {
  const { lesson, loading, error, load } = useLesson();

  const getFullText = () => {
    if (!lesson?.text) return "";
    return lesson.id ? `Lesson #${lesson.id}: ${lesson.text}` : lesson.text;
  };

  const copy = async () => {
    const full = getFullText();
    if (!full) return;

    try {
      await navigator.clipboard.writeText(full);
    } catch {
      window.prompt("Copia el texto:", full);
    }
  };

  const tweet = () => {
    const full = getFullText();
    if (!full) return;

    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(full)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const facebook = () => {
    const full = getFullText();
    if (!full) return;

    const shareUrl = encodeURIComponent(window.location.href);
    const quote = encodeURIComponent(full);
    const url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${quote}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="page">
      {/* Fondo extra con estrellas (capas CSS) */}
      <div className="spaceLayer" aria-hidden="true" />

      <header className="topbar">
        {/* Foto con link arriba a la izquierda */}
        <a
          className="photoLink"
          href="https://thesolaropposites.com/lessonalyzer/"
          target="_blank"
          rel="noreferrer"
          aria-label="Go to original Lessonalyzer"
        >
          {/* Pon aquí tu foto (local o URL). Ej: /logo.png en /public */}
          <img src="https://picsum.photos/64" alt="Lessonalyzer" className="photo" />
        </a>

        <div className="brand">
          <div className="dot" />
          <span>Lessonalyzer</span>
        </div>

        <button className="btn small" onClick={load} disabled={loading}>
          Analyze
        </button>
      </header>

      <main className="main">
        <div className="layout">
          {/* Banner izquierdo */}
          <aside className="banner bannerLeft" aria-label="Left banner">
            <div className="bannerBadge">NEW</div>
            <h3 className="bannerTitle">Solar Specials</h3>
            <p className="bannerText">
              Tap the purple card to generate a fresh lesson ✨
            </p>
            <div className="bannerPills">
              <span className="pill">React</span>
              <span className="pill">TS</span>
              <span className="pill">Vite</span>
            </div>
          </aside>

          <div className="content">
            <h1 className="pageTitle">Lessonalyzer</h1>

            <LessonCard
              lesson={lesson}
              loading={loading}
              error={error}
              onNew={load}
              onCopy={copy}
              onTweet={tweet}
              onFacebook={facebook}
            />

            {/* Banner debajo de las lessons */}
            <div className="banner bannerBottom" aria-label="Bottom banner">
              <div className="bannerRow">
                <div>
                  <h3 className="bannerTitle">Hot take generator</h3>
                  <p className="bannerText">
                    Copy, tweet or share — and keep clicking for more 🔁
                  </p>
                </div>
                <div className="bannerIcon" aria-hidden="true">☀️</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Animación 2D de fuego quemando desde abajo */}
      <div className="burn" aria-hidden="true" />

      {/* Footer con links */}
      <footer className="bottomLinks" aria-label="Legal links">
        <a href="#" target="_blank" rel="noreferrer">
          Terms of Service
        </a>
        <span className="sep">•</span>
        <a href="#" target="_blank" rel="noreferrer">
          Privacy Policy
        </a>
        <span className="sep">•</span>
        <a href="#" target="_blank" rel="noreferrer">
          About Ads
        </a>
      </footer>
    </div>
  );
}