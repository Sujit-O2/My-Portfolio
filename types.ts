
export interface Project {
  title: string;
  subtitle?: string;
  period: string;
  description: string;
  problemSolved?: string; // New field for detailed expansion
  tags: string[];
  level?: number;
  category?: 'Web' | 'GUI' | 'Console';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Language' | 'Framework' | 'Tool' | 'Database';
}

export interface Certification {
  name: string;
  issuer?: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
