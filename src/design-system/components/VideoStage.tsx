import { useEffect, useRef, useState } from 'react';
import type { VideoClip } from '../../config/media';
import { Button } from './Button';
import './components.css';

export interface VideoStageProps {
  clips: VideoClip[];
}

export function VideoStage({ clips }: VideoStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeClip = clips[activeIndex] ?? clips[0];
  const isYoutube = Boolean(activeClip?.youtubeEmbedUrl);
  const isPortrait = activeClip?.aspect === 'portrait';

  useEffect(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [activeIndex]);

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  if (!activeClip) return null;

  return (
    <div className="ds-video-stage">
      {clips.length > 1 && (
        <div className="ds-video-tabs" role="tablist" aria-label="Game video clips">
          {clips.map((clip, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ds-video-tab ${active ? 'ds-video-tab--active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                {clip.label}
              </button>
            );
          })}
        </div>
      )}

      <div className={`ds-video-frame ${isPortrait ? 'ds-video-frame--portrait' : ''}`}>
        {isYoutube ? (
          isPortrait ? (
            <div className="ds-video-portrait-shell">
              <iframe
                key={activeClip.id}
                className="ds-video-iframe"
                src={activeClip.youtubeEmbedUrl}
                title={activeClip.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <iframe
              key={activeClip.id}
              className="ds-video-iframe"
              src={activeClip.youtubeEmbedUrl}
              title={activeClip.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )
        ) : (
          <>
            <video
              key={activeClip.id}
              ref={videoRef}
              className="ds-video-el"
              src={activeClip.src}
              controls={isPlaying}
              playsInline
              preload="metadata"
              muted={isMuted}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            />
            {!isPlaying && (
              <button
                type="button"
                className="ds-video-overlay"
                onClick={handleTogglePlay}
                aria-label={`Play ${activeClip.title}`}
              >
                <span className="ds-video-play-btn">▶ Play Video</span>
              </button>
            )}
          </>
        )}
      </div>

      <div className="ds-video-bar">
        <div className="ds-video-meta">
          <strong className="ds-video-meta__title">{activeClip.title}</strong>
          <span className="ds-video-meta__desc">{activeClip.description}</span>
        </div>

        <div className="ds-video-actions">
          {isYoutube && activeClip.externalUrl ? (
            <Button
              href={activeClip.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
            >
              Open on YouTube ↗
            </Button>
          ) : (
            <>
              <Button variant="primary" size="sm" onClick={handleTogglePlay}>
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleToggleMute}>
                {isMuted ? 'Unmute' : 'Mute'}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
