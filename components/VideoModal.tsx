'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { meta } from '@/content/meta';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { track } from '@/lib/analytics';
import styles from './VideoModal.module.css';

type VideoModalContextValue = {
  isOpen: boolean;
  openVideo: () => void;
  closeVideo: () => void;
};

const VideoModalContext = createContext<VideoModalContextValue | null>(null);

export default function VideoModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openVideo = useCallback(() => {
    track('video_open');
    setIsOpen(true);
  }, []);
  const closeVideo = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openVideo, closeVideo }),
    [isOpen, openVideo, closeVideo]
  );

  return (
    <VideoModalContext.Provider value={value}>
      {children}
      <VideoDialog isOpen={isOpen} onClose={closeVideo} />
    </VideoModalContext.Provider>
  );
}

export function useVideoModal(): VideoModalContextValue {
  const ctx = useContext(VideoModalContext);
  if (!ctx) {
    throw new Error('useVideoModal must be used within a VideoModalProvider');
  }
  return ctx;
}

function VideoDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const v = ui[locale].video;
  const videoRef = useRef<HTMLVideoElement>(null);

  // Lock body scroll while the modal is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Pause playback before unmounting (belt-and-suspenders — unmounting the
  // <video> already stops the sound).
  const handleClose = useCallback(() => {
    videoRef.current?.pause();
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={v.title}
      >
        <button
          type="button"
          className={styles.close}
          aria-label={v.close}
          onClick={handleClose}
        >
          <span className={styles.closeX} aria-hidden="true" />
        </button>

        <video
          ref={videoRef}
          className={styles.video}
          src={meta.presentationVideo.src}
          poster={meta.presentationVideo.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          {v.unsupported}
        </video>
      </div>
    </div>
  );
}
