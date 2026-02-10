
export interface CertificateRecord {
  id: string;
  timestamp: string;
  certNumber: string;
  quantity: number;
  activityName: string;
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
