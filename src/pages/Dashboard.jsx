import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI';
import { Package, ShoppingCart, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();

    const stats = [
        { title: 'Products', description: 'Explore our latest collection', icon: Package, link: '/products', color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
        { title: 'Your Cart', description: 'Check out your selected items', icon: ShoppingCart, link: '/cart', color: 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' },
        { title: 'Profile', description: 'Manage your settings', icon: User, link: '/profile', color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' },
    ];

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Welcome, {user?.name}!</h1>
                <p className="text-gray-600 dark:text-gray-400">Here's what's happening today in your dashboard.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="p-6 group hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                            <div className={`${stat.color} p-3 rounded-lg`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <Link to={stat.link}>
                                <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{stat.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{stat.description}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <Card className="p-8 bg-indigo-600 dark:bg-indigo-700 text-white border-none">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-bold">New Summer Collection!</h2>
                    <p className="mt-4 text-indigo-100 text-lg">
                        Check out our latest arrivals and get up to 50% off on your first purchase.
                        Limited time offer for our registered members.
                    </p>
                    <Link to="/products" className="inline-block mt-8">
                        <Button variant="secondary" size="lg">
                            Shop Now
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
