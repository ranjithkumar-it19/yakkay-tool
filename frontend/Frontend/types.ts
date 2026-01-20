
export type AuthPage = 'login' | 'register' | 'forgot-password';
export type ModuleType = 'whatsapp' | 'ocr' | 'social-media' | 'email-marketing';

export interface Contact {
  id: string;
  name: string;
  number: string;
  message: string;
  image: string;
  status: 'Pending' | 'Sent' | 'Error';
  sentTime: string;
  error: string;
}

export interface OCRHistoryItem {
  id: string;
  fileName: string;
  date: string;
  data: any[];
}

export interface SocialPost {
  id: string;
  image: string;
  platforms: string[];
  content: string;
  hashtags: string;
  time: string;
  source: 'Manual' | 'AI' | 'Scheduled';
  status: 'Published' | 'Scheduled' | 'Failed';
}

export interface EmailRecipient {
  id: string;
  name: string;
  email: string;
  status: 'Audience' | 'Sent' | 'Failed' | 'Pending';
  timestamp: string;
}

export interface EmailLog {
  day: string;
  count: number;
}

export interface ConfigState {
  googleSheets: {
    sheetId: string;
    sheetName: string;
  };
  n8n: {
    baseUrl: string;
    webhookPath: string;
  };
  whatsapp: {
    apiBaseUrl: string;
  };
  social: {
    facebook: { pageId: string; accessToken: string };
    instagram: { businessId: string; fbAccessToken: string };
    twitter: { apiKey: string; apiSecret: string; accessToken: string; accessSecret: string };
    linkedin: { accessToken: string; authorUrn: string };
    apiKeys: { gemini: string; openai: string; charset: string; tavily: string };
  };
  email: {
    sheetPath: string;
    sheetId: string;
    sheetName: string;
  };
}
