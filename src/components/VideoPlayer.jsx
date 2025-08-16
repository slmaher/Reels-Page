import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const VideoPlayer = ({ 
  video, 
  transcription, 
  onVideoEnd, 
  isActive,
  onReady 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  const handleClick = useCallback(() => {
    setUserInteracted(true);
  }, []);

  const handleIframeLoad = useCallback(() => {
    setIsLoading(false);
    if (onReady) onReady();
  }, [onReady]);

  const handleIframeError = useCallback(() => {
    setHasError(true);
    setIsLoading(false);
  }, []);

  // Reset states when video changes
  useEffect(() => {
    if (video) {
      setIsLoading(false);
      setHasError(false);
      setUserInteracted(false);
    }
  }, [video]);

  if (!video) return null;
  
  // Extract YouTube video ID
  const videoId = video.url ? video.url.split('v=')[1] : null;
  const startTime = video.startTime || 0;
  const clipDuration = video.clipDuration || 10;
  const endTime = startTime + clipDuration;
  
  // Create iframe src with YouTube branding completely hidden
  const iframeSrc = `https://www.youtube.com/embed/${videoId}?start=${startTime}&end=${endTime}&modestbranding=1&rel=0&showinfo=0&controls=0&autoplay=0&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1&loop=0&playlist=${videoId}`;

  return (
    <div className="video-player-container bg-black" onClick={handleClick}>
      {/* Main Video Player - Direct YouTube Iframe */}
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-full h-full">
          <iframe
            src={iframeSrc}
            className="video-iframe rounded"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            loading="lazy"
          />
        </div>
      </div>
      


      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white text-center p-4">
          <div>
            <div className="text-2xl mb-2">⚠️</div>
            <div className="text-lg font-semibold mb-2">Video Unavailable</div>
            <div className="text-sm opacity-80">{video.title}</div>
            <div className="text-xs opacity-60 mt-2">This video may be private or unavailable</div>
            <div className="mt-4">
              <a 
                href={video.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm transition-colors"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      )}
      
      {/* Video Overlay - Only at the bottom for text readability */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
      
      {/* Transcription Overlay */}
      {transcription && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="absolute bottom-32 left-4 right-4 z-10"
        >
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <motion.p 
              className="text-white text-sm leading-relaxed font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {transcription.text}
            </motion.p>
          </div>
        </motion.div>
      )}


    </div>
  );
};

export default VideoPlayer;
