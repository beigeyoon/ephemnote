export interface Note {
  id: string;
  content: string;
  token: string;
  password?: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
  views: number;
}

export interface CreateNoteData {
  content: string;
  password?: string;
  expiresAt: Date;
}

export interface UpdateNoteData {
  content: string;
  password?: string;
  expiresAt: Date;
}
