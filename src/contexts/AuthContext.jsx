import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

const API_URLS = [
    'http://localhost/react-ecommerce-store/backend/public/api',
    'http://localhost:8000/api'
];

async function tryApiCall(path, options) {
    let lastError;
    for (const baseUrl of API_URLS) {
        try {
            const url = `${baseUrl}/${path}`;
            console.log(`Attempting API call to: ${url}`);
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    ...options.headers,
                }
            });

            const contentType = response.headers.get("content-type");
            if (contentType && contentType.includes("application/json")) {
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message || 'Request failed');
                }
                return { success: true, data };
            } else {
                const text = await response.text();
                console.error(`Non-JSON response from ${url}:`, text);
                lastError = new Error("Server returned non-JSON response.");
                if (response.status === 404) continue;
                break;
            }
        } catch (error) {
            console.warn(`Failed ${path} at ${baseUrl}:`, error);
            lastError = error;
        }
    }
    return { success: false, message: lastError ? lastError.message : "Could not connect to server." };
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const sendOtp = async (email) => {
        return await tryApiCall('send-otp', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
    };

    const register = async (username, email, password, otp) => {
        const result = await tryApiCall('register', {
            method: 'POST',
            body: JSON.stringify({
                name: username,
                email: email,
                password: password,
                password_confirmation: password,
                otp: otp,
            }),
        });

        if (result.success) {
            setUser({
                email: result.data.user.email,
                name: result.data.user.name,
                token: result.data.token,
                joined: new Date().toLocaleDateString(),
            });
        }

        return result;
    };

    const login = async (email, password) => {
        const result = await tryApiCall('login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        if (result.success) {
            setUser({
                email: result.data.user.email,
                name: result.data.user.name,
                token: result.data.token,
                joined: new Date().toLocaleDateString(),
            });
        }

        return result;
    };

    const logout = () => {
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        sendOtp,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

