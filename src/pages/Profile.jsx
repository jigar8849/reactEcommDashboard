import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input } from '../components/UI';
import { User, Save, Shield, Mail, Edit3, X } from 'lucide-react';

const Profile = () => {
    const { user, updateUserProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: user?.password || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUserProfile(formData);
        setIsEditing(false);
    };

    const cancelEdit = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            password: user?.password || '',
        });
        setIsEditing(false);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <header>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Your Profile</h1>
                <p className="text-gray-600 dark:text-gray-400">Manage your personal information and security</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <User className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg">{user?.name}</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">{user?.email}</p>
                        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                            {!isEditing && (
                                <Button onClick={() => setIsEditing(true)} variant="secondary" className="w-full">
                                    <Edit3 className="w-4 h-4 mr-2" />
                                    Edit Profile
                                </Button>
                            )}
                        </div>
                    </Card>
                </div>

                <div className="md:col-span-2">
                    <Card className="p-6 md:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                                <Shield className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                                <h3 className="font-bold text-gray-900 dark:text-gray-100">Account Details</h3>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <Input
                                    label="Full Name"
                                    disabled={!isEditing}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />

                                <div className="relative">
                                    <Input
                                        label="Email Address"
                                        type="email"
                                        disabled={!isEditing}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="pr-10"
                                    />
                                    <Mail className="absolute right-3 top-9 h-4 w-4 text-gray-400 dark:text-gray-500" />
                                </div>

                                <Input
                                    label="Password"
                                    type="password"
                                    disabled={!isEditing}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>

                            {isEditing && (
                                <div className="flex gap-4 pt-4">
                                    <Button type="submit" className="flex-1">
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Changes
                                    </Button>
                                    <Button type="button" variant="secondary" className="flex-1" onClick={cancelEdit}>
                                        <X className="w-4 h-4 mr-2" />
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;
