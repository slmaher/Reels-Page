import { useState, useEffect, useCallback } from 'react';

export const usePerformance = () => {
  const [isPreloading, setIsPreloading] = useState(false);
  const [cache, setCache] = useState(new Map());
  const [performanceMetrics, setPerformanceMetrics] = useState({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0
  });

  // Preload next video
  const preloadVideo = useCallback(async (videoUrl) => {
    if (cache.has(videoUrl)) return;
    
    setIsPreloading(true);
    const startTime = performance.now();
    
    try {
      // Simulate preloading (in real app, this would preload the iframe)
      await new Promise(resolve => setTimeout(resolve, 100));
      
      setCache(prev => new Map(prev.set(videoUrl, {
        loaded: true,
        timestamp: Date.now()
      })));
      
      const loadTime = performance.now() - startTime;
      setPerformanceMetrics(prev => ({
        ...prev,
        loadTime: Math.min(prev.loadTime, loadTime)
      }));
    } catch (error) {
      // Silent error handling
    } finally {
      setIsPreloading(false);
    }
  }, [cache]);

  // Measure render performance
  const measureRender = useCallback((componentName) => {
    const startTime = performance.now();
    
    return () => {
      const renderTime = performance.now() - startTime;
      setPerformanceMetrics(prev => ({
        ...prev,
        renderTime: Math.max(prev.renderTime, renderTime)
      }));
    };
  }, []);

  // Memory usage monitoring
  useEffect(() => {
    if ('memory' in performance) {
      const updateMemoryUsage = () => {
        setPerformanceMetrics(prev => ({
          ...prev,
          memoryUsage: performance.memory.usedJSHeapSize / 1024 / 1024 // MB
        }));
      };
      
      updateMemoryUsage();
      const interval = setInterval(updateMemoryUsage, 5000);
      
      return () => clearInterval(interval);
    }
  }, []);

  // Cache cleanup
  useEffect(() => {
    const cleanupCache = () => {
      const now = Date.now();
      const maxAge = 5 * 60 * 1000; // 5 minutes
      
      setCache(prev => {
        const newCache = new Map();
        for (const [key, value] of prev) {
          if (now - value.timestamp < maxAge) {
            newCache.set(key, value);
          }
        }
        return newCache;
      });
    };
    
    const interval = setInterval(cleanupCache, 60000); // Every minute
    return () => clearInterval(interval);
  }, []);

  return {
    isPreloading,
    cache,
    performanceMetrics,
    preloadVideo,
    measureRender
  };
};
