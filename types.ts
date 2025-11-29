export interface GeneratedSite {
  html: string;
  description: string;
}

export enum ViewMode {
  PREVIEW = 'PREVIEW',
  CODE = 'CODE'
}

export interface Tab {
  id: string;
  title: string;
  url: string;
  content: string | null;
  isLoading: boolean;
  favicon?: string;
}

export interface Asset {
  id: string;
  type: 'image' | 'video' | 'text';
  name: string;
  data: string; // Base64 string
  mimeType: string;
}

export interface Project {
  id: string;
  name: string;
  content?: string | null;
  assets?: Asset[];
}