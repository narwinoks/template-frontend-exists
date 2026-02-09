import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AuthState, LoginResponse } from "@/types/auth";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: (data: LoginResponse): void => {
                set({
                    user: data.user,
                    token: data.token,
                    isAuthenticated: true,
                });
            },

            logout: (): void => {
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                });
            },
        }),
        {
            name: "access_token",
            storage: createJSONStorage(() => localStorage),
        }
    )
);