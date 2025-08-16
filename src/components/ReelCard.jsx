import React, { useCallback} from "react";
import { motion } from "framer-motion";
import VideoPlayer from "./VideoPlayer";
import CreatorInfo from "./CreatorInfo";
import InteractionButtons from "./InteractionButtons";

const ReelCard = ({
  video,
  transcription,
  isActive,
  onVideoEnd,
  onReady,
  onLike,
  onShare,
  onComments,
}) => {
  const handleVideoEnd = useCallback(() => {
    if (onVideoEnd) onVideoEnd();
  }, [onVideoEnd]);

  const handleReady = useCallback(() => {
    if (onReady) onReady();
  }, [onReady]);

  if (!video) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0.3 }}
      transition={{ duration: 0.3 }}
      className="reel-container"
    >
      {/* Video Player */}
      <VideoPlayer
        video={video}
        transcription={transcription}
        isActive={isActive}
        onVideoEnd={handleVideoEnd}
        onReady={handleReady}
      />

      {/* Creator Info */}
      <CreatorInfo video={video} />

      {/* Interaction Buttons */}
      <InteractionButtons
        video={video}
        onLike={onLike}
        onShare={onShare}
        onComments={onComments}
      />

      {/* Video Title and Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="absolute top-20 left-4 right-20 z-10"
      >
        <h2 className="text-white text-lg font-semibold leading-tight mb-2">
          {video.title}
        </h2>

        {/* Category and Skill Tags */}
        <div className="flex flex-wrap gap-2">
          {video.category && (
            <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
              {video.category}
            </span>
          )}
          {video.subcategory && (
            <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
              {video.subcategory}
            </span>
          )}
          {video.skill && (
            <span className="px-2 py-1 bg-blue-500/80 backdrop-blur-sm rounded-full text-xs text-white font-medium">
              {video.skill}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ReelCard;
