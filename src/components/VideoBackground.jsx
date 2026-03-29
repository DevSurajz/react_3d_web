import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

export function VideoBackground({ className = '', overlayClass = '' }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sourceHLS = 'https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8';
    const sourceMP4 = '/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1';
    let hls;

    const playVideo = () => {
      video.play().catch(e => console.log('Auto-play prevented by browser', e));
    };

    const handleFallback = () => {
      video.src = sourceMP4;
      playVideo();
    };

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(sourceHLS);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, playVideo);
      
      hls.on(Hls.Events.ERROR, function (event, data) {
        if (data.fatal) {
          hls.destroy();
          handleFallback();
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = sourceHLS;
      video.addEventListener('loadedmetadata', playVideo);
      video.addEventListener('error', handleFallback);
    } else {
      handleFallback();
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  return (
    <div className={`absolute inset-0 w-full h-full z-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: 'saturate(0)' }}
      >
        <source src="/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1" type="video/mp4" />
      </video>
      {overlayClass && <div className={`absolute inset-0 ${overlayClass}`} />}
    </div>
  );
}
