import { useEffect, useRef, useState } from "react";

export default function IntroVideo({ isOpen, onFinish }) {
  const videoRef = useRef(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleClose = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    setTimeout(() => {
      onFinish();
    }, 750);
  };

  useEffect(() => {
    if (!isOpen) return;

    setIsLeaving(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // If autoplay is blocked, let user skip or tap play
        });
      }
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`intro-overlay${isLeaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Vídeo de abertura da Pousada Vila Serena"
    >
      <video
        ref={videoRef}
        className="intro-video"
        src="/videos/abertura.mp4"
        autoPlay
        muted={isMuted}
        playsInline
        preload="auto"
        onEnded={handleClose}
        onError={handleClose}
      />

      <div className="intro-vignette" aria-hidden="true" />

      <div className="intro-controls">
        <button
          type="button"
          className="intro-btn intro-btn--ghost"
          onClick={toggleSound}
        >
          {isMuted ? "Ativar som" : "Silenciar"}
        </button>
        <button
          type="button"
          className="intro-btn intro-btn--primary"
          onClick={handleClose}
        >
          Pular abertura &#8594;
        </button>
      </div>
    </div>
  );
}
