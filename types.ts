export interface AIAnalysis {
  genre: string;
  mood: string; // e.g., "🔥 Energetic", "🌧️ Melancholy"
  commentary: string; // The "DJ" remark
}

export interface MusicPost {
  id: string;
  url: string;
  note?: string; // Optional user comment
  username: string;
  isAnonymous: boolean;
  timestamp: number;
  analysis: AIAnalysis | null;
}

export interface SubmissionData {
  url: string;
  note: string;
  username: string;
  isAnonymous: boolean;
}