export interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "dokter" | "perawat" | "apoteker";
    unit?: string;
}

export interface LoginResponse {
    token: string;
    refresh_token: string;
    user: User;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (data: LoginResponse) => void;
    logout: () => void;
}