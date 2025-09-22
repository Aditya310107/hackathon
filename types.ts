export interface User {
  username: string;
  age: number;
  score: number;
  badges: string[];
}

export enum View {
  LOGIN = 'login',
  AGE_PROMPT = 'age_prompt',
  KIDS_SECTION = 'kids_section',
  ADULTS_SECTION = 'adults_section',
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  image?: string; // For kids' quizzes
  explanation: string;
  videoUrl?: string; // YouTube video ID
}

export interface LearningTopic {
  title: string;
  description: string;
  videoId: string;
  thumbnail: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  avatar: string;
}

export interface Badge {
  name: string;
  icon: string;
  description: string;
  minScore: number;
}

export interface EcoChallenge {
  title: string;
  description: string;
  icon: string;
  points: number;
}

export interface Video {
  title: string;
  videoId: string;
  thumbnail: string;
}
