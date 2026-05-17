import { create } from "zustand";
import { TOKEN_KEY } from "@/lib/api/client";

interface AuthState {
  token: string | null;
  username: string | null;
  isAuthenticated: boolean;
  setToken: (token: string, username?: string) => void;
  logout: () => void;
}

const initialToken = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
const initialUser = typeof window !== "undefined" ? localStorage.getItem("vanshavriksh.user") : null;

export const useAuth = create<AuthState>((set) => ({
  token: initialToken,
  username: initialUser,
  isAuthenticated: !!initialToken,
  setToken: (token, username) => {
    localStorage.setItem(TOKEN_KEY, token);
    if (username) localStorage.setItem("vanshavriksh.user", username);
    set({ token, username: username || null, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("vanshavriksh.user");
    set({ token: null, username: null, isAuthenticated: false });
  },
}));
