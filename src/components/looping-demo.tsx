import { useEffect, useId, useRef, useState } from "react";

type LoopingDemoProps = {
  /** Path without extension; the `.webm` and `.mp4` encodes sit beside it. */
  src: string;
  /** Still shown before playback and under reduced motion. */
  poster: string;
  label: string;
  width: number;
  height: number;
};

/**
 * A short silent clip of the real app that loops like a GIF, at a fraction of
 * a GIF's size. It plays only while on screen, holds on its poster for readers
 * who ask for reduced motion, and respects an explicit pause or play choice
 * across scroll and tab visibility changes.
 */
export function LoopingDemo({ src, poster, label, width, height }: LoopingDemoProps) {
  const videoId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackPreferenceRef = useRef<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;

    const sync = () => {
      const preference = playbackPreferenceRef.current;
      const shouldPlay =
        isVisible &&
        document.visibilityState === "visible" &&
        (preference === true || (preference === null && !reducedMotion.matches));

      if (shouldPlay) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      playbackPreferenceRef.current = true;
      void video.play().catch(() => {
        playbackPreferenceRef.current = null;
      });
    } else {
      playbackPreferenceRef.current = false;
      video.pause();
    }
  };

  return (
    <div className="looping-demo-frame" style={{ aspectRatio: `${width} / ${height}` }}>
      <video
        id={videoId}
        ref={videoRef}
        className="looping-demo"
        aria-label={label}
        width={width}
        height={height}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        className="looping-demo__toggle"
        aria-controls={videoId}
        aria-label={isPlaying ? `Pause demo: ${label}` : `Play demo: ${label}`}
        onClick={togglePlayback}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {isPlaying ? (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          ) : (
            <path d="m8.5 5.5 9.5 6.5-9.5 6.5z" />
          )}
        </svg>
      </button>
    </div>
  );
}
