export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: Category;
  dateAdded: string;
  dateUpdated?: string;
  lastViewed?: string;
}

export type Category = 'work' | 'study' | 'personal';

export type SortOrder = 'asc' | 'desc';

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (username: string, email: string, password?: string) => Promise<boolean>;
}
