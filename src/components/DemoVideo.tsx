import { useRef, useState } from 'react';

type DemoVideoProps = {
  name: string;
  label: string;
  compact?: boolean;
};

export function DemoVideo({ name, label, compact }: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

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
      <div className='demo-video-wrap'>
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
        <button
          type='button'
          className='demo-play-toggle'
          onClick={togglePlayback}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}
