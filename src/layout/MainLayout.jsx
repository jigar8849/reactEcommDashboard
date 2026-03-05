import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, LayoutDashboard, Package, Clock, Sun, Moon } from 'lucide-react';

const Navbar = () => {
    const { user, handleLogout, remainingTime, theme, toggleTheme } = useAuth();
    const { totalItems } = useCart();

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 fixed w-full z-30 top-0 transition-colors duration-300">
            <div className="px-3 py-3 lg:px-5 lg:pl-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center justify-start">
                        <NavLink to="/dashboard" className="flex ml-2 md:mr-24 items-center">
                            <span className="self-center text-xl font-bold sm:text-2xl whitespace-nowrap text-indigo-600 dark:text-indigo-400">E-Dash</span>
                        </NavLink>
                        <div className="hidden md:flex space-x-8 ml-10">
                            <NavLink to="/dashboard" className={({ isActive }) => `flex items-center py-2 text-sm font-medium transition-colors ${isActive ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>
                                <LayoutDashboard className="w-4 h-4 mr-2" />
                                Dashboard
                            </NavLink>
                            <NavLink to="/products" className={({ isActive }) => `flex items-center py-2 text-sm font-medium transition-colors ${isActive ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>
                                <Package className="w-4 h-4 mr-2" />
                                Products
                            </NavLink>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        <div className="hidden sm:flex items-center text-xs font-semibold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800">
                            <Clock className="w-3 h-3 mr-1" />
                            Session: {formatTime(remainingTime)}
                        </div>

                        <NavLink to="/cart" className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            <ShoppingCart className="w-6 h-6" />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                                    {totalItems}
                                </span>
                            )}
                        </NavLink>

                        <div className="flex items-center ml-3 gap-2">
                            <NavLink to="/profile" className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mr-2">
                                    <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <span className="hidden lg:inline">{user?.name}</span>
                            </NavLink>
                            <button
                                onClick={() => handleLogout()}
                                className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 pt-16">
            <Navbar />
            <main className="p-4 md:ml-0 h-auto">
                <div className="container mx-auto max-w-7xl">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
