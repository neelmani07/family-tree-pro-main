// Member & tree types matching Spring Boot backend
export type Gender = "MALE" | "FEMALE" | "OTHER";

export interface Member {
  id: number | string;
  fullName: string;
  gender: Gender;
  dateOfBirth?: string | null;
  dateOfDeath?: string | null;
  village?: string | null;
  profession?: string | null;
  photoUrl?: string | null;
  bio?: string | null;
  aliveStatus?: boolean;
  generationNumber?: number | null;
  fatherId?: number | string | null;
  motherId?: number | string | null;
}

export interface TreeNode {
  member: Member;
  spouses: Member[];
  children: TreeNode[];
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
}

export interface GalleryImage {
  id: number | string;
  title: string;
  description?: string | null;
  imageUrl: string;
  uploadedBy?: string | null;
  createdAt: string;
}

export interface NewsUpdate {
  id: number | string;
  title: string;
  summary: string;
  content?: string | null;
  publishedAt: string;
  activeStatus: boolean;
}
