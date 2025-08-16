// Simple test to verify mock data and API functions
import { mockVideos, mockTranscriptions } from './src/utils/mockData.js';
import { getRandomClip, getRandomTranscription } from './src/utils/api.js';

console.log('Testing Mock Data...');

// Test videos data
console.log('Mock Videos:', mockVideos);
console.log('Mock Videos length:', mockVideos.length);

// Test transcriptions data
console.log('Mock Transcriptions:', mockTranscriptions);
console.log('Transcription categories:', Object.keys(mockTranscriptions));

// Test random clip generation
if (mockVideos.length > 0) {
  const testVideo = mockVideos[0];
  const clip = getRandomClip(testVideo);
  console.log('Test video:', testVideo);
  console.log('Generated clip:', clip);
}

// Test transcription matching
if (mockVideos.length > 0 && Object.keys(mockTranscriptions).length > 0) {
  const testVideo = mockVideos[0];
  const transcription = getRandomTranscription(mockTranscriptions, testVideo.category);
  console.log('Test video category:', testVideo.category);
  console.log('Matched transcription:', transcription);
}

console.log('Test completed!');

