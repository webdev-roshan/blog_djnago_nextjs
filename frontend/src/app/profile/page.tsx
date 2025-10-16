'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import axiosInstance from '@/lib/axios';
import { useUserProfile } from '@/hooks/useUser';
import Link from 'next/link';
import { User, Home, LogOut, Edit, Lock, Settings, Loader2, AlertCircle, CheckCircle, Calendar, UserCheck } from 'lucide-react';

const DashboardPage: React.FC = () => {
    const router = useRouter();
    const { data: user, isLoading, isError } = useUserProfile();

    const handleLogout = async () => {
        await axiosInstance.post('/auth/logout/');
        router.push('/login');
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-4">
                <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">
                    <div className="flex items-center justify-center space-x-3">
                        <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
                        <p className="text-lg text-gray-700 font-medium">Loading your profile...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white shadow-2xl rounded-2xl p-8 border border-gray-100 text-center">
                    <div className="mx-auto h-16 w-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                        <AlertCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Authentication Error</h2>
                    <p className="text-gray-600 mb-6">Error fetching profile. Please login again.</p>
                    <Link
                        href="/login"
                        className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 transform hover:scale-[1.02]"
                    >
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    const formatGender = (gender: string) => {
        switch (gender) {
            case 'M': return 'Male';
            case 'F': return 'Female';
            case 'O': return 'Other';
            default: return gender;
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Not provided';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
            {/* Header */}
            <div className="bg-white shadow-lg border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <User className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                                <p className="text-sm text-gray-600">Welcome back, {user?.fullname}!</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                href="/"
                                className="inline-flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-lg"
                            >
                                <Home className="h-4 w-4 mr-2" />
                                Home
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 transform hover:scale-[1.02]"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="lg:col-span-2">
                        <div className="bg-white shadow-2xl rounded-2xl border border-gray-100 overflow-hidden">
                            {/* Card Header */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-10">
                                <div className="flex items-center space-x-6">
                                    <div className="h-20 w-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                        <User className="h-10 w-10 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-1">{user?.fullname}</h2>
                                        <p className="text-blue-100 text-lg">{user?.email}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="px-8 py-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-500 mb-2">
                                                Full Name
                                            </label>
                                            <p className="text-lg text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                                                {user?.fullname}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-500 mb-2">
                                                Email Address
                                            </label>
                                            <p className="text-lg text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                                                {user?.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-500 mb-2">
                                                Date of Birth
                                            </label>
                                            <p className="text-lg text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                                                {formatDate(user?.date_of_birth)}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-500 mb-2">
                                                Gender
                                            </label>
                                            <p className="text-lg text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                                                {formatGender(user?.gender || '')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions Sidebar */}
                    <div className="space-y-6">
                        {/* Account Stats */}
                        <div className="bg-white shadow-2xl rounded-2xl border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Account Status</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 font-medium">Account Status</span>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                                        <CheckCircle className="h-3 w-3 mr-1" />
                                        Active
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 font-medium">Profile Completion</span>
                                    <span className="text-sm font-bold text-gray-900">
                                        {user?.date_of_birth ? '100%' : '80%'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white shadow-2xl rounded-2xl border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <button className="w-full text-left px-4 py-4 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                    <div className="flex items-center space-x-3">
                                        <Edit className="h-5 w-5 text-gray-500" />
                                        <span className="text-sm font-semibold text-gray-700">Edit Profile</span>
                                    </div>
                                </button>
                                <button className="w-full text-left px-4 py-4 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                    <div className="flex items-center space-x-3">
                                        <Lock className="h-5 w-5 text-gray-500" />
                                        <span className="text-sm font-semibold text-gray-700">Change Password</span>
                                    </div>
                                </button>
                                <button className="w-full text-left px-4 py-4 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                    <div className="flex items-center space-x-3">
                                        <Settings className="h-5 w-5 text-gray-500" />
                                        <span className="text-sm font-semibold text-gray-700">Account Settings</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
