export interface Product {
  id: number;
  category: 'Sherwani' | 'Indo Western' | 'Koti Kurta' | 'Jodhpuri' | 'Blazer';
  imageUrl: string;
}

export type Category = 'All' | 'Sherwani' | 'Indo Western' | 'Koti Kurta' | 'Jodhpuri' | 'Blazer';

export interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  suggestions?: QA[];
}

export interface QA {
  question: string;
  answer: string;
}