import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface Props {
  url: string;
  poster?: string;
}

export default function VideoPlayer({ url, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const isHls = url.includes(".m3u8");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHls && Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(video);

      return () => {
        hls.destroy();
      };
    } else {
      video.src = url;
    }
  }, [url, isHls]);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.play();
    setPlaying(true);
  };

  return (
    <div className="video-wrapper">
      {!playing && poster && (
        <div
          className="poster"
          style={{ backgroundImage: `url(${poster})` }}
          onClick={handlePlay}
        >
          <div className="play-btn">▶</div>
        </div>
      )}

      <video
        key={url}   // ✅ важно
        ref={videoRef}
        className="video"
        controls
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}