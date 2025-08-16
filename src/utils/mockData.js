export const mockVideos = [
  {
    id: "vid001",
    title: "Introduction to Neural Networks",
    skill: "Machine Learning",
    tags: ["neural-networks", "ai-basics"],
    category: "AI & Data Science",
    subcategory: "Deep Learning",
    url: "https://www.youtube.com/watch?v=aircAruvnKk",
    duration: 600,
    creator: {
      name: "3Blue1Brown"
    }
  },
  {
    id: "vid002",
    title: "React Hooks Explained",
    skill: "Frontend Development",
    tags: ["react", "javascript", "hooks"],
    category: "Web Development",
    subcategory: "React",
    url: "https://www.youtube.com/watch?v=TNhaISOUy6Q",
    duration: 480,
    creator: {
      name: "Web Dev Simplified"
    }
  },
  {
    id: "vid003",
    title: "Python for Data Science",
    skill: "Data Science",
    tags: ["python", "data-science", "pandas"],
    category: "Programming",
    subcategory: "Python",
    url: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
    duration: 720,
    creator: {
      name: "DataCamp"
    }
  }
];

// Alternative working video URLs for testing
export const mockVideosAlternative = [
  {
    id: "vid001",
    title: "Introduction to Neural Networks",
    skill: "Machine Learning",
    tags: ["neural-networks", "ai-basics"],
    category: "AI & Data Science",
    subcategory: "Deep Learning",
    url: "https://www.youtube.com/watch?v=aircAruvnKk",
    duration: 600,
    creator: {
      name: "3Blue1Brown"
    }
  },
  {
    id: "vid002",
    title: "React Hooks Explained",
    skill: "Frontend Development",
    tags: ["react", "javascript", "hooks"],
    category: "Web Development",
    subcategory: "React",
    url: "https://www.youtube.com/watch?v=TNhaISOUy6Q",
    duration: 480,
    creator: {
      name: "Web Dev Simplified"
    }
  },
  {
    id: "vid003",
    title: "Python for Data Science",
    skill: "Data Science",
    tags: ["python", "data-science", "pandas"],
    category: "Programming",
    subcategory: "Python",
    url: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
    duration: 720,
    creator: {
      name: "DataCamp"
    }
  }
];

export const mockTranscriptions = {
  "AI & Data Science": [
    "Neural networks learn by adjusting weights to minimize error across training data, using algorithms like backpropagation.",
    "Deep learning models can automatically discover patterns in data without explicit feature engineering.",
    "Machine learning algorithms improve their performance through experience and data exposure."
  ],
  "Web Development": [
    "React hooks allow functional components to manage state and side effects without classes.",
    "Modern web development emphasizes component-based architecture and reusable UI elements.",
    "Frontend frameworks help developers build interactive and responsive user interfaces."
  ],
  "Programming": [
    "Python's simplicity and extensive libraries make it ideal for data analysis and scientific computing.",
    "Good programming practices include writing clean, readable code and following established conventions.",
    "Version control systems like Git help developers collaborate and track code changes."
  ]
};
