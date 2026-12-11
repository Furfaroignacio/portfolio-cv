import { useEffect, useRef, useState } from "react";

/**
 * Video corto de demo (sin audio, en loop). Solo se descarga y reproduce
 * cuando entra en pantalla, y respeta prefers-reduced-motion: en ese caso
 * queda el poster quieto hasta que la persona toque "Reproducir".
 */
export function DemoVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        className="block h-auto w-full"
        width={432}
        height={934}
        poster={`${src}-poster.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar la demo" : "Reproducir la demo"}
        className="
          absolute bottom-3 right-3
          rounded-full
          bg-black/70 px-3 py-1.5
          text-xs font-medium text-white
          backdrop-blur
          transition hover:bg-black/85
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
        "
      >
        {playing ? "❚❚ Pausar" : "▶ Reproducir"}
      </button>
    </div>
  );
}
