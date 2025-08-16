import React from 'react';
import { motion } from 'framer-motion';

const CreatorInfo = ({ video }) => {
  if (!video) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="creator-info"
    >
      {/* Creator Picture */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
        {video.creator?.picture ? (
          <img
            src={video.creator.picture}
            alt={video.creator.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-sm font-medium">
            {video.creator?.name?.charAt(0) || 'U'}
          </div>
        )}
      </div>
      
      {/* Creator Details */}
      <div className="flex flex-col">
        <span className="text-sm font-medium text-white">
          {video.creator?.name || 'Unknown Creator'}
        </span>
        <div className="flex items-center space-x-2 text-xs text-white/70">
          {video.category && (
            <span className="px-2 py-1 bg-white/10 rounded-full">
              {video.category}
            </span>
          )}
          {video.subcategory && (
            <span className="px-2 py-1 bg-white/10 rounded-full">
              {video.subcategory}
            </span>
          )}
        </div>
        {video.skill && (
          <span className="text-xs text-accent font-medium">
            {video.skill}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default CreatorInfo;
