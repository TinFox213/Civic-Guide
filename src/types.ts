export interface ElectionStep {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'upcoming' | 'active' | 'completed';
  icon: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface UserPreferences {
  zipCode: string;
  state: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
}
