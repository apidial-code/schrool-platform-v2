import { useEffect, useRef } from "react";

interface BunnyVideoPlayerProps {
  videoId: string;
  thumbnailUrl?: string;
  className?: string;
}

// Bunny.net Stream Library ID for SCHROOL
const BUNNY_LIBRARY_ID = "360729";

export function BunnyVideoPlayer({ videoId, thumbnailUrl, className = "" }: BunnyVideoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Bunny.net iframe player will auto-load when mounted
  }, [videoId]);

  // Bunny.net embed URL format: https://iframe.mediadelivery.net/embed/{libraryId}/{videoId}
  const embedUrl = `https://iframe.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${videoId}?autoplay=false&preload=true`;

  // Don't render if no videoId
  if (!videoId) {
    return (
      <div className={`relative w-full bg-gray-100 flex items-center justify-center ${className}`} style={{ paddingBottom: "56.25%" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-gray-500">No video available</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${className}`} style={{ paddingBottom: "56.25%" }}>
      <iframe
        ref={iframeRef}
        src={embedUrl}
        loading="lazy"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: "none",
        }}
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        allowFullScreen
        title="Lesson Video"
      />
    </div>
  );
}
