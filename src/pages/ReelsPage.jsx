import React, { useEffect, useCallback} from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";
import ReelCard from "../components/ReelCard";

import { useReels } from "../hooks/useReels";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ReelsPage = () => {


  const {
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
    totalVideos,
  } = useReels();

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowUp":
        case "ArrowLeft":
          e.preventDefault();
          goToPrevious();
          break;
        case "ArrowDown":
        case "ArrowRight":
          e.preventDefault();
          goToNext();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious]);

  // Handle swipe navigation
  const handleSlideChange = useCallback(
    (swiper) => {
      goToIndex(swiper.activeIndex);
    },
    [goToIndex]
  );

  const handleVideoEnd = useCallback(() => {
    goToNext();
  }, [goToNext]);

  const handleLike = useCallback((liked) => {
    console.log("Video liked:", liked);
  }, []);

  const handleShare = useCallback(() => {
    console.log("Video shared");
  }, []);

  const handleComments = useCallback((show) => {
    console.log("Comments toggled:", show);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <div className="text-white text-xl mb-2">
            Loading Educational Content
          </div>
          <div className="text-white/60 text-sm">
            Preparing your learning experience...
          </div>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="h-full flex items-center justify-center bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white text-xl text-center"
        >
          <div className="mb-4">😕</div>
          <div>{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-primary rounded-lg hover:bg-primary/80 transition-colors"
          >
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  // No videos state
  if (videos.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white text-xl"
        >
          No videos available
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-full bg-black">


      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-0 left-0 right-0 z-10 p-4 text-white text-center"
      >
        <h1 className="text-xl font-bold">Educational Reels</h1>
        <p className="text-sm text-white/70">
          {currentIndex + 1} of {totalVideos}
        </p>
        {currentVideo?.skill && (
          <div className="learning-badge mt-2">
            <span>{currentVideo.skill}</span>
          </div>
        )}
      </motion.div>

      {/* Swiper Container */}
      <Swiper
        direction="vertical"
        slidesPerView={1}
        spaceBetween={0}
        navigation={false}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        modules={[Navigation, Pagination, Keyboard]}
        className="h-full"
        onSlideChange={handleSlideChange}
        onSwiper={(swiper) => {
          // Initialize with current index
          swiper.slideTo(currentIndex);
        }}
      >
        {videos.map((video, index) => (
          <SwiperSlide key={video.id || index}>
            <ReelCard
              video={video}
              transcription={currentTranscription}
              isActive={index === currentIndex}
              onVideoEnd={handleVideoEnd}
              onReady={() => {
                if (index === currentIndex) {
                  preloadNext();
                }
              }}
              onLike={handleLike}
              onShare={handleShare}
              onComments={handleComments}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/50 text-xs text-center"
      >
        <div className="mb-2">Swipe up/down or use arrow keys</div>
        <div className="flex space-x-4 text-xs">
          <span>↑ Previous</span>
          <span>↓ Next</span>
        </div>
      </motion.div>
    </div>
  );
};

export default ReelsPage;
