import React, { createContext, useContext, useState, useEffect } from 'react';
import { KeychainSDK, KeychainKeyTypes } from 'keychain-sdk';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('username');
        if (storedUser) {
            setUser({ name: storedUser });
        }
        setIsLoading(false);
    }, []);

    const login = async (username) => {
        if (!window.hive_keychain) {
            toast.error('Please install Hive Keychain extension!');
            return false;
        }

        try {
            const keychain = new KeychainSDK(window);
            const loginParams = {
                data: {
                    username,
                    message: 'Login Request',
                    method: KeychainKeyTypes.posting,
                    title: 'Login',
                },
            };

            const loginResult = await keychain.login(loginParams.data);

            if (loginResult.success) {
                toast.success(`Welcome back, @${username}!`);
                localStorage.setItem('username', username);
                // We don't strictly need to store the key in localStorage for simple auth checks,
                // but keeping the username is enough for presentation.
                // For actual signing, Keychain will request approval again or use the cached session within the extension.

                setUser({ name: username });
                return true;
            } else {
                toast.error('Login failed.');
                return false;
            }
        } catch (error) {
            console.error('Login Error:', error);
            toast.error('An error occurred during login.');
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('username');
        localStorage.removeItem('publicKey'); // Remove if we stored it previously
        setUser(null);
        toast.info('Logged out successfully.');
    };

    const value = {
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
