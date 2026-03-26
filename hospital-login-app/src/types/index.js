// This file defines TypeScript types or interfaces used throughout the application.

export interface LoginFormData {
    username: string;
    password: string;
}

export interface LoginProps {
    onSubmit: (data: LoginFormData) => void;
}