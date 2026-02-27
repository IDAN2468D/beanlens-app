export interface User {
    id: string;
    email: string;
    name?: string;
    role: 'USER' | 'ADMIN';
    avatarUrl?: string;
    rank?: string;
    scans?: number;
    points?: number;
    createdAt?: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}
