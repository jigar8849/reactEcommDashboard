import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [sessionExpiry, setSessionExpiry] = useState(null);
    const [remainingTime, setRemainingTime] = useState(0);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const navigate = useNavigate();

    // Handle theme persistence and application
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    // Load user and session from localStorage on mount
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('currentUser'));
        const expiry = localStorage.getItem('sessionExpiry');

        if (storedUser && expiry) {
            const remaining = parseInt(expiry) - Date.now();
            if (remaining > 0) {
                setUser(storedUser);
                setSessionExpiry(parseInt(expiry));
            } else {
                handleLogout('Session expired');
            }
        }
    }, []);

    // Update remaining time every second
    useEffect(() => {
        if (!sessionExpiry) return;

        const interval = setInterval(() => {
            const remaining = Math.max(0, sessionExpiry - Date.now());
            setRemainingTime(Math.ceil(remaining / 1000));

            if (remaining <= 0) {
                handleLogout('Session expired');
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [sessionExpiry]);

    const handleRegister = (userData) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userExists = users.find(u => u.email === userData.email);

        if (userExists) {
            toast.error('User already exists with this email');
            return false;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        toast.success('Registration successful! Please login.');
        return true;
    };

    const handleLogin = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const expiry = Date.now() + SESSION_DURATION;
            setUser(foundUser);
            setSessionExpiry(expiry);
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            localStorage.setItem('sessionExpiry', expiry.toString());
            toast.success(`Welcome back, ${foundUser.name}!`);
            navigate('/dashboard');
            return true;
        } else {
            toast.error('Invalid email or password');
            return false;
        }
    };

    const handleLogout = useCallback((message = 'Logged out successfully') => {
        setUser(null);
        setSessionExpiry(null);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('sessionExpiry');
        if (message) toast(message);
        navigate('/login');
    }, [navigate]);

    const updateUserProfile = (updatedData) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map(u => (u.email === user.email ? { ...u, ...updatedData } : u));

        localStorage.setItem('users', JSON.stringify(updatedUsers));
        localStorage.setItem('currentUser', JSON.stringify({ ...user, ...updatedData }));
        setUser({ ...user, ...updatedData });
        toast.success('Profile updated successfully!');
    };

    return (
        <AuthContext.Provider value={{
            user,
            handleRegister,
            handleLogin,
            handleLogout,
            updateUserProfile,
            remainingTime,
            theme,
            toggleTheme,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
