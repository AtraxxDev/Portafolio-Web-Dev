'use client';

import { useEffect, useRef, useState } from 'react';
import { withSiteBasePath } from '@/lib/site-path';

export function GameplayPreview({
  src,
  poster,
  visible,
  playing,
}: {
  src: string;
  poster: string;
  visible: boolean;
  playing: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const posterUrl = withSiteBasePath(poster);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <div
      className={`absolute inset-0 bg-cover bg-position-[50%_42%] motion-safe:transition-opacity motion-safe:duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{ backgroundImage: `url(${posterUrl})` }}
    >
      <video
        ref={videoRef}
        src={withSiteBasePath(src)}
        poster={posterUrl}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        hidden={failed}
        onError={() => setFailed(true)}
        className="size-full object-cover object-[50%_42%]"
      />
    </div>
  );
}
