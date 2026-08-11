"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { PlaylistContent } from "@/types";
import styles from "./MusicProvider.module.css";

type MusicStatus =
  | "idle"
  | "playing"
  | "paused"
  | "unavailable"
  | "blocked";

type MusicContextValue = {
  hasTrack: boolean;
  status: MusicStatus;
  isPlaying: boolean;
  isPausedForVideo: boolean;
  play: () => Promise<boolean>;
  pause: () => void;
  toggle: () => Promise<boolean>;
  pauseForVideo: () => void;
  resumeAfterVideo: () => Promise<boolean>;
};

const INITIAL_VOLUME = 0.3;
const FADE_IN_DURATION = 1_200;
const MusicContext = createContext<MusicContextValue | null>(null);

type MusicProviderProps = {
  children: ReactNode;
  playlist: PlaylistContent;
};

export function MusicProvider({ children, playlist }: MusicProviderProps) {
  const track = playlist.backgroundTrack;
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const playPromiseRef = useRef<Promise<boolean> | null>(null);
  const resumeAfterVideoRef = useRef(false);
  const videoActiveRef = useRef(false);
  const [status, setStatus] = useState<MusicStatus>("idle");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPausedForVideo, setIsPausedForVideo] = useState(false);
  const hasTrack = Boolean(track.src);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeIn = useCallback(
    (audio: HTMLAudioElement) => {
      cancelFade();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        audio.volume = INITIAL_VOLUME;
        return;
      }

      const startedAt = performance.now();

      const updateVolume = (now: number) => {
        const progress = Math.max(
          0,
          Math.min((now - startedAt) / FADE_IN_DURATION, 1),
        );
        audio.volume = INITIAL_VOLUME * progress;

        if (progress < 1 && !audio.paused) {
          fadeFrameRef.current = requestAnimationFrame(updateVolume);
        } else {
          fadeFrameRef.current = null;
        }
      };

      fadeFrameRef.current = requestAnimationFrame(updateVolume);
    },
    [cancelFade],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = INITIAL_VOLUME;

    return cancelFade;
  }, [cancelFade, track.src]);

  const play = useCallback(() => {
    if (playPromiseRef.current) return playPromiseRef.current;

    if (videoActiveRef.current) return Promise.resolve(false);

    const audio = audioRef.current;

    if (!track.src || !audio) {
      setIsPlaying(false);
      setStatus("unavailable");
      return Promise.resolve(false);
    }

    if (!audio.paused) {
      setIsPlaying(true);
      setStatus("playing");
      return Promise.resolve(true);
    }

    cancelFade();
    audio.volume = 0;

    const playbackAttempt = (async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setStatus("playing");
        fadeIn(audio);
        return true;
      } catch {
        cancelFade();
        setIsPlaying(false);
        setStatus(audio.error ? "unavailable" : "blocked");
        return false;
      } finally {
        playPromiseRef.current = null;
      }
    })();

    playPromiseRef.current = playbackAttempt;
    return playbackAttempt;
  }, [cancelFade, fadeIn, track.src]);

  const pause = useCallback(() => {
    cancelFade();

    const audio = audioRef.current;
    if (!track.src || !audio) {
      setIsPlaying(false);
      setStatus("unavailable");
      return;
    }

    audio.pause();
    setIsPlaying(false);
    setStatus("paused");
  }, [cancelFade, track.src]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;

    if (audio && !audio.paused) {
      pause();
      return false;
    }

    return play();
  }, [pause, play]);

  const pauseForVideo = useCallback(() => {
    if (videoActiveRef.current) return;

    const audio = audioRef.current;
    videoActiveRef.current = true;
    setIsPausedForVideo(true);
    resumeAfterVideoRef.current = Boolean(audio && !audio.paused);

    if (resumeAfterVideoRef.current) pause();
  }, [pause]);

  const resumeAfterVideo = useCallback(() => {
    if (!videoActiveRef.current) return Promise.resolve(false);

    const shouldResume = resumeAfterVideoRef.current;
    videoActiveRef.current = false;
    resumeAfterVideoRef.current = false;
    setIsPausedForVideo(false);
    return shouldResume ? play() : Promise.resolve(false);
  }, [play]);

  const value = useMemo(
    () => ({
      hasTrack,
      status,
      isPlaying,
      isPausedForVideo,
      play,
      pause,
      toggle,
      pauseForVideo,
      resumeAfterVideo,
    }),
    [
      hasTrack,
      isPausedForVideo,
      isPlaying,
      pause,
      pauseForVideo,
      play,
      resumeAfterVideo,
      status,
      toggle,
    ],
  );

  return (
    <MusicContext.Provider value={value}>
      {track.src ? (
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          loop
          onPlay={() => {
            setIsPlaying(true);
            setStatus("playing");
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            cancelFade();
            setIsPlaying(false);
            setStatus("unavailable");
          }}
        >
          Trình duyệt của bạn không hỗ trợ phát âm thanh.
        </audio>
      ) : null}
      {children}
      <MusicDock playlist={playlist} />
    </MusicContext.Provider>
  );
}

function MusicDock({ playlist }: { playlist: PlaylistContent }) {
  const { hasTrack, isPausedForVideo, isPlaying, status, toggle } = useMusic();
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const playlistId = useId();
  const playlistButtonRef = useRef<HTMLButtonElement>(null);
  const unavailable = !hasTrack || status === "unavailable";
  const controlDisabled = unavailable || isPausedForVideo;
  const label = isPausedForVideo
    ? "Nhạc nền đang tạm dừng cho video"
    : unavailable
    ? "Nhạc nền không khả dụng"
    : isPlaying
      ? "Tắt nhạc nền"
      : "Bật nhạc nền";
  const statusLabel = isPausedForVideo
    ? "Tạm dừng cho video"
    : getStatusLabel(status, hasTrack);

  useEffect(() => {
    if (!playlistOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setPlaylistOpen(false);
      playlistButtonRef.current?.focus();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [playlistOpen]);

  return (
    <div className={styles.dock}>
      {playlistOpen ? (
        <aside
          id={playlistId}
          className={styles.playlistPanel}
          aria-labelledby={`${playlistId}-title`}
        >
          <div className={styles.playlistHeader}>
            <div>
              <p className={styles.playlistEyebrow}>Our little soundtrack</p>
              <h2 id={`${playlistId}-title`}>{playlist.title}</h2>
            </div>
            <button
              type="button"
              className={styles.panelClose}
              onClick={() => setPlaylistOpen(false)}
              aria-label="Đóng danh sách nhạc"
            >
              ×
            </button>
          </div>

          <p className={styles.playlistDescription}>{playlist.description}</p>

          <div className={styles.nowPlaying}>
            <span className={styles.albumMark} aria-hidden="true">
              {isPlaying ? "Ⅱ" : "♪"}
            </span>
            <span>
              <small>{statusLabel}</small>
              {playlist.backgroundTrack.title ? (
                <strong>{playlist.backgroundTrack.title}</strong>
              ) : null}
              {playlist.backgroundTrack.artist ? (
                <span>{playlist.backgroundTrack.artist}</span>
              ) : null}
            </span>
          </div>

          <ol className={styles.trackList}>
            {playlist.tracks.map((track, index) => (
              <li key={track.id}>
                <span className={styles.trackNumber} aria-hidden="true">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <span className={styles.trackCopy}>
                  <strong>{track.title}</strong>
                  <small>{track.artist}</small>
                </span>
                {track.href ? (
                  <a href={track.href} target="_blank" rel="noreferrer">
                    Mở ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </aside>
      ) : null}

      <div className={styles.controls}>
        <button
          ref={playlistButtonRef}
          type="button"
          className={styles.playlistToggle}
          aria-label={playlistOpen ? "Đóng danh sách nhạc" : "Mở danh sách nhạc"}
          aria-expanded={playlistOpen}
          aria-controls={playlistId}
          title="Danh sách nhạc"
          onClick={() => setPlaylistOpen((open) => !open)}
        >
          <span aria-hidden="true">≡</span>
          <span className={styles.controlLabel}>Playlist</span>
        </button>
        <span className={styles.divider} aria-hidden="true" />
        <button
          type="button"
          className={styles.musicToggle}
          aria-label={label}
          aria-pressed={isPlaying}
          disabled={controlDisabled}
          title={label}
          onClick={() => void toggle()}
        >
          <span className={styles.icon} aria-hidden="true">
            {isPlaying ? "Ⅱ" : "♪"}
          </span>
          <span className={styles.controlLabel}>Nhạc</span>
        </button>
      </div>
    </div>
  );
}

function getStatusLabel(status: MusicStatus, hasTrack: boolean) {
  if (!hasTrack || status === "unavailable") return "Không khả dụng";
  if (status === "blocked") return "Đang chờ bạn bật lại";
  if (status === "playing") return "Đang phát";
  if (status === "paused") return "Đã tạm dừng";
  return "Sẵn sàng khi mở câu chuyện";
}

export function useMusic() {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider.");
  }

  return context;
}
