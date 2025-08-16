import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchVideos, fetchTranscriptions, getRandomClip, getRandomTranscription } from '../utils/api';

export const useReels = () => {
  const [videos, setVideos] = useState([]);
  const [transcriptions, setTranscriptions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Add timestamp for cache busting
  const [dataTimestamp] = useState(() => Date.now());

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Add timeout for faster fallback
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 3000)
        );
        
        // Fetch data with individual error handling and timeout
        let videosData, transcriptionsData;
        
        try {
          videosData = await Promise.race([fetchVideos(), timeoutPromise]);
        } catch (videoError) {
          videosData = [];
        }
        
        try {
          transcriptionsData = await Promise.race([fetchTranscriptions(), timeoutPromise]);
        } catch (transcriptionError) {
          transcriptionsData = {};
        }
        
        // Validate videos data
        if (!videosData || !Array.isArray(videosData) || videosData.length === 0) {
          videosData = [];
        }
        
        // Validate transcriptions data
        if (!transcriptionsData || typeof transcriptionsData !== 'object') {
          transcriptionsData = {};
        }
        
        // Process videos only if we have data
        if (videosData.length > 0) {
          // Create clips from videos deterministically
          const allClips = [];
          
          // Filter valid videos and sort by deterministic index
          const uniqueVideos = videosData
            .filter(video => video && video.id)
            .sort((a, b) => (a.deterministicIndex || 0) - (b.deterministicIndex || 0));
          
          // Create exactly one clip per video for consistency
          uniqueVideos.forEach((video, index) => {
            const clip = getRandomClip(video, index);
            if (clip) {
              allClips.push({
                ...clip,
                timestamp: dataTimestamp,
                deterministicOrder: index
              });
            }
          });
          
          // Sort clips deterministically by deterministic order
          const sortedClips = allClips.sort((a, b) => a.deterministicOrder - b.deterministicOrder);
          
          // Take first 6 clips (or all if less than 6)
          const finalClips = sortedClips.slice(0, 6);
          
          setVideos(finalClips);
        } else {
          setVideos([]);
        }
        
        setTranscriptions(transcriptionsData);
        
      } catch (err) {
        setError(`Failed to load content: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Memoized current video and transcription
  const currentVideo = useMemo(() => {
    if (videos.length === 0) return null;
    return videos[currentIndex];
  }, [videos, currentIndex]);

  const currentTranscription = useMemo(() => {
    if (!currentVideo || !transcriptions || Object.keys(transcriptions).length === 0) return null;
    return getRandomTranscription(transcriptions, currentVideo.category);
  }, [currentVideo, transcriptions]);

  // Navigation functions
  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % videos.length);
  }, [videos.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + videos.length) % videos.length);
  }, [videos.length]);

  const goToIndex = useCallback((index) => {
    if (index >= 0 && index < videos.length) {
      setCurrentIndex(index);
    }
  }, [videos.length]);

  // Preload next video
  const preloadNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % videos.length;
    // This would typically involve preloading the video element
    // For now, we'll just ensure the data is ready
  }, [currentIndex, videos.length]);



  return {
    videos,
    currentVideo,
    currentTranscription,
    currentIndex,
    loading,
    error,
    goToNext,
    goToPrevious,
    goToIndex,
    preloadNext,
    totalVideos: videos.length
  };
};
