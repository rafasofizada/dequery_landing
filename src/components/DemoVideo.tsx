import { CSSProperties, useRef, useState } from 'react';

type DemoVideoProps = {
  name: string;
  label: string;
  compact?: boolean;
  mobileMinWidth?: number;
};

export function DemoVideo({ name, label, compact, mobileMinWidth = 780 }: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [mobileZoomed, setMobileZoomed] = useState(true);
  const [hasPanned, setHasPanned] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <div className='demo-frame'>
      <div
        className={`demo-video-wrap ${mobileZoomed ? '' : 'is-mobile-fit'}`}
        style={{ '--mobile-video-w': `${mobileMinWidth}px` } as CSSProperties}
        onScroll={() => {
          if (!hasPanned) setHasPanned(true);
        }}
      >
        <video
          ref={videoRef}
          className={`demo-video ${compact ? 'is-compact' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload='auto'
          poster={`/demos/${name}-poster.png`}
          aria-label={label}
        >
          <source src={`/demos/${name}.webm`} type='video/webm' />
          <source src={`/demos/${name}.mp4`} type='video/mp4' />
        </video>
      </div>

      {mobileZoomed && !hasPanned && (
        <span className='demo-pan-hint' aria-hidden='true'>Swipe to pan ↔</span>
      )}

      <div className='demo-controls'>
        <button
          type='button'
          className='demo-control-btn demo-mobile-zoom-toggle'
          onClick={() => setMobileZoomed((prev) => !prev)}
          aria-label={mobileZoomed ? `Fit ${label} to screen` : `Zoom ${label}`}
        >
          {mobileZoomed ? 'Fit' : 'Zoom'}
        </button>
        <button
          type='button'
          className='demo-control-btn demo-play-toggle'
          onClick={togglePlayback}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}
