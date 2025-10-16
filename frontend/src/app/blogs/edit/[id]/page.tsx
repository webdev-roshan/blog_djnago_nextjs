'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useBlog, useUpdateBlog } from '@/hooks/useBlog';
import { useUserProfile } from '@/hooks/useUser';
import BlogForm from '@/components/BlogForm';
import { CreateBlogData } from '@/types/blog';
import { ArrowLeft, Edit, Loader2, AlertCircle, Lock } from 'lucide-react';

const EditBlogPage = () => {
  const params = useParams();
  const router = useRouter();
  const blogId = params.id as string;
  
  const { data: blog, isLoading: blogLoading, isError: blogError } = useBlog(blogId);
  const { data: user, isLoading: userLoading } = useUserProfile();
  const updateBlogMutation = useUpdateBlog();

  const handleUpdateBlog = (data: CreateBlogData) => {
    updateBlogMutation.mutate(
      { id: parseInt(blogId), data },
      {
        onSuccess: (updatedBlog) => {
          router.push(`/blogs/${updatedBlog.id}`);
        },
      }
    );
  };

  // Show loading while fetching data
  if (blogLoading || userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Loader2 className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
              <p className="text-lg text-gray-600 font-medium">Loading blog...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle blog not found
  if (blogError || !blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Blog Not Found</h2>
              <p className="text-gray-600 mb-6">The blog you're trying to edit doesn't exist or has been removed.</p>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle user not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Authentication Required</h2>
              <p className="text-gray-600 mb-6">You need to be logged in to edit this blog post.</p>
              <Link
                href="/login"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
              >
                Go to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle unauthorized access (not the author)
  if (user.id !== blog.author) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Lock className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
              <p className="text-gray-600 mb-6">You can only edit your own blog posts.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/blogs/${blog.id}`}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
                >
                  View Blog
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link
              href={`/blogs/${blog.id}`}
              className="inline-flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-lg"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Blog
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Edit className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Edit Blog</h1>
                <p className="text-sm text-gray-600">Update your blog post</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Error Message */}
          {updateBlogMutation.isError && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-red-800 mb-1">Error Updating Blog</h3>
                  <p className="text-sm text-red-700">
                    {updateBlogMutation.error?.message || 'Failed to update blog. Please try again.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Blog Form */}
          <BlogForm
            initialData={blog}
            onSubmit={handleUpdateBlog}
            isLoading={updateBlogMutation.isPending}
            submitText="Update Blog"
          />

          {/* Info Section */}
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-yellow-900 mb-4">Editing Guidelines</h3>
            <ul className="space-y-2 text-sm text-yellow-800">
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Make sure your changes improve the content quality</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Update the banner image if it no longer represents your content</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Consider how your changes might affect existing comments</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Save your changes regularly to avoid losing your work</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditBlogPage;