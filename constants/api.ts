import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Use your IP address instead of localhost for physical devices
const API_URL = Platform.OS === 'web' ? 'http://localhost:8000' : 'http://YOUR_LOCAL_IP:8000';

async function request(endpoint: string, options: RequestInit = {}) {
    const token = await SecureStore.getItemAsync('userToken');

    const headers: Record<string, string> = {
        'Accept': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'API Request Failed');
    }

    return response.json();
}

export const authApi = {
    login: async (username: string, password: string) => {
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(`${API_URL}/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData.toString(),
        });

        if (!response.ok) throw new Error('Login Failed');

        const data = await response.json();
        await SecureStore.setItemAsync('userToken', data.access_token);
        return data;
    },
    signup: async (userData: any) => {
        return request('/users/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
    },
    getMe: async () => {
        return request('/users/me/');
    }
};

export const progressApi = {
    getHistory: async () => {
        return request('/progress/');
    },
    saveEntry: async (entryData: any) => {
        return request('/progress/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entryData),
        });
    }
};

export const shopApi = {
    getProducts: async () => {
        return request('/products/');
    }
};
