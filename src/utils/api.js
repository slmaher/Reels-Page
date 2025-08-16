import axios from 'axios';
import { mockVideos, mockTranscriptions } from './mockData';

const API_BASE_URL = 'https://api.jsonbin.io/v3';

// Force mock data for testing (set to true for faster loading)
const FORCE_MOCK_DATA = true;

// Version for cache busting - increment this to force fresh data
const DATA_VERSION = 'v2.0';

export const fetchVideos = async () => {
  if (FORCE_MOCK_DATA) {
    // Add version to mock data to ensure consistency
    return mockVideos.map((video, index) => ({
      ...video,
      version: DATA_VERSION,
      deterministicIndex: index
    }));
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/b/689b3a9cae596e708fc82c19/latest?meta=false`);
    
    // Validate the response structure
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    } else {
      return mockVideos;
    }
  } catch (error) {
    return mockVideos;
  }
};

export const fetchTranscriptions = async () => {
  if (FORCE_MOCK_DATA) {
    // Add version to transcriptions to ensure consistency
    return {
      ...mockTranscriptions,
      version: DATA_VERSION
    };
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/b/689b3ab243b1c97be91c75da/latest?meta=false`);
    
    // Validate the response structure
    if (response.data && typeof response.data === 'object' && Object.keys(response.data).length > 0) {
      return response.data;
    } else {
      return mockTranscriptions;
    }
  } catch (error) {
    return mockTranscriptions;
  }
};

export const getRandomClip = (video, clipIndex = 0) => {
  if (!video || typeof video !== 'object' || !video.id || !video.url) {
    return null;
  }
  
  const duration = video.duration || 600;
  const maxStartTime = Math.max(0, duration - 10);
  // Use deterministic start time based on clipIndex for consistent results
  const startTime = (clipIndex * 30) % maxStartTime;
  
  return {
    ...video,
    id: `${video.id}_clip_${clipIndex}`,
    originalId: video.id,
    startTime,
    clipDuration: 10
  };
};

export const getRandomTranscription = (transcriptions, category) => {
  if (!transcriptions || !category || !transcriptions[category]) {
    return null;
  }
  
  const categoryTranscriptions = transcriptions[category];
  if (!Array.isArray(categoryTranscriptions) || categoryTranscriptions.length === 0) {
    return null;
  }
  
  // Use deterministic index based on category for consistent results
  const categoryHash = category.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const index = categoryHash % categoryTranscriptions.length;
  const text = categoryTranscriptions[index];
  
  return {
    text: text,
    category: category
  };
};
