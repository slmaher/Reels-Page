# Educational Reels – Interactive Micro-Learning Platform  

This project is a **ReactJS PWA-ready Reels Page** that delivers short educational video clips with interactive and gamified features to enhance user engagement.  

## Key Features  
- Randomized 10-second clips: Loads non-repeating snippets from YouTube videos (hidden branding).  
- Transcription overlays: Clean, animated text overlays from category-based datasets.  
- Creator info: Displays creator picture, name, category, subcategory, and skill label.  
- Interactions: Like, comment, and share to boost engagement.  
- Gamification: XP system, badges, and progress tracking.  
- Responsive & PWA Ready: Works seamlessly on desktop and mobile.  

## Performance Optimizations  
- Smart preloading & caching of upcoming clips.  
- Lazy loading & code splitting.  
- Smooth transitions (60fps) using Framer Motion.  
- Memory management & performance monitoring hooks.  

## Architecture  
```
src/
├── components/        # Reusable UI (VideoPlayer, InteractionButtons, Progress, etc.)
├── hooks/             # Custom hooks (useReels, usePerformance)
├── pages/             # Main ReelsPage
├── utils/             # API integration & mock data
├── styles/            # Global styles (Tailwind + animations)
```

## Design System  
- Dark Theme + Glassmorphism  
- Primary Gradient: #3B82F6 → #8B5CF6  
- Animations: Slide-in, bounce, glow for achievements  
- Typography: Modern, bold headings + clean body text  

## Getting Started  
```bash
# Clone repository
git clone <repo-url>
cd youversetask

# Install dependencies
npm install

# Run dev server
npm run dev
```

Build for production:  
```bash
npm run build && npm run preview
```

## Approach (Thinking Process)  
- Built with React functional components and hooks for modularity.  
- Created custom hooks for video clip randomization, performance, and engagement tracking.  
- Used TailwindCSS and Framer Motion for responsive UI and animations.  
- Followed a PWA-first approach with caching, offline readiness, and smooth navigation.  
- Designed with user experience, performance, and creativity in mind, aligning with Youverse evaluation criteria.  

---

In short: This project demonstrates an engaging, performance-optimized, PWA-ready Reels Page with micro-learning focus, gamification, and interactivity, built on a clean modular React architecture.  
