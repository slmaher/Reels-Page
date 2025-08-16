import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, MessageCircle, Bookmark, Star, Zap } from 'lucide-react';

const InteractionButtons = ({ video, onLike, onShare, onComments }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isRated, setIsRated] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [engagementScore, setEngagementScore] = useState(0);

  const handleLike = useCallback(() => {
    setIsLiked(!isLiked);
    setEngagementScore(prev => prev + (isLiked ? -1 : 1));
    if (onLike) onLike(!isLiked);
  }, [isLiked, onLike]);

  const handleBookmark = useCallback(() => {
    setIsBookmarked(!isBookmarked);
    setEngagementScore(prev => prev + (isBookmarked ? -2 : 2));
  }, [isBookmarked]);

  const handleRate = useCallback(() => {
    setIsRated(!isRated);
    setEngagementScore(prev => prev + (isRated ? -3 : 3));
  }, [isRated]);

  const handleShare = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: video?.title || 'Check out this video',
          url: video?.url || window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(video?.url || window.location.href);
        alert('Link copied to clipboard!');
      }
      if (onShare) onShare();
    } catch (error) {
      // Silent error handling
    }
  }, [video, onShare]);

  const handleComments = useCallback(() => {
    setShowComments(!showComments);
    if (onComments) onComments(!showComments);
  }, [showComments, onComments]);

  return (
    <div className="interaction-buttons">
      {/* Engagement Score */}
      {engagementScore > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-r from-green-400 to-blue-500 text-white text-xs px-2 py-1 rounded-full mb-2 text-center"
        >
          +{engagementScore} XP
        </motion.div>
      )}
      
      {/* Like Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleLike}
        className="btn-primary"
      >
        <motion.div
          animate={isLiked ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <Heart
            size={24}
            className={isLiked ? 'text-red-500 fill-current' : 'text-white'}
          />
        </motion.div>
      </motion.button>

      {/* Bookmark Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleBookmark}
        className="btn-primary"
      >
        <Bookmark
          size={24}
          className={isBookmarked ? 'text-yellow-400 fill-current' : 'text-white'}
        />
      </motion.button>

      {/* Rate Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleRate}
        className="btn-primary"
      >
        <Star
          size={24}
          className={isRated ? 'text-yellow-400 fill-current' : 'text-white'}
        />
      </motion.button>

      {/* Share Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleShare}
        className="btn-primary"
      >
        <Share2 size={24} />
      </motion.button>

      {/* Comments Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleComments}
        className="btn-primary"
      >
        <MessageCircle size={24} />
      </motion.button>

      {/* Comments Modal */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="absolute right-16 bottom-0 w-80 bg-white rounded-lg shadow-2xl p-4 z-50"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Comments</h3>
              <button
                onClick={() => setShowComments(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {/* Placeholder comments */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800">
                      User {i}
                    </div>
                    <div className="text-sm text-gray-600">
                      This is a placeholder comment {i}. Great video!
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-3 border-t">
              <input
                type="text"
                placeholder="Add a comment..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractionButtons;
