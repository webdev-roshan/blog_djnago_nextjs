'use client';

import React, { useState, useEffect } from 'react';
import { CreateBlogData, Blog } from '@/types/blog';
import { FileText, Image, Save, Loader2 } from 'lucide-react';

interface BlogFormProps {
  initialData?: Blog;
  onSubmit: (data: CreateBlogData) => void;
  isLoading?: boolean;
  submitText?: string;
}

const BlogForm: React.FC<BlogFormProps> = ({
  initialData,
  onSubmit,
  isLoading = false,
  submitText = 'Create Blog'
}) => {
  const [formData, setFormData] = useState<CreateBlogData>({
    title: '',
    description: '',
    banner: ''
  });

  const [errors, setErrors] = useState<Partial<CreateBlogData>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        banner: initialData.banner
      });
    }
  }, [initialData]);

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateBlogData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title must be less than 200 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!formData.banner.trim()) {
      newErrors.banner = 'Banner URL is required';
    } else {
      try {
        new URL(formData.banner);
      } catch {
        newErrors.banner = 'Please enter a valid URL';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof CreateBlogData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Field */}
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
            Blog Title
          </label>
          <div className="relative">
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter an engaging title for your blog"
              value={formData.title}
              onChange={handleChange}
              className={`w-full px-4 py-4 pl-12 border rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 text-gray-900 placeholder-gray-500 transition-all duration-200 hover:bg-white hover:border-gray-300 ${
                errors.title ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500'
              }`}
              disabled={isLoading}
            />
            <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          {errors.title && (
            <p className="mt-2 text-sm text-red-600 font-medium">{errors.title}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            {formData.title.length}/200 characters
          </p>
        </div>

        {/* Banner URL Field */}
        <div>
          <label htmlFor="banner" className="block text-sm font-semibold text-gray-700 mb-3">
            Banner Image URL
          </label>
          <div className="relative">
            <input
              id="banner"
              type="url"
              name="banner"
              placeholder="https://example.com/image.jpg"
              value={formData.banner}
              onChange={handleChange}
              className={`w-full px-4 py-4 pl-12 border rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 text-gray-900 placeholder-gray-500 transition-all duration-200 hover:bg-white hover:border-gray-300 ${
                errors.banner ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500'
              }`}
              disabled={isLoading}
            />
            <Image className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          {errors.banner && (
            <p className="mt-2 text-sm text-red-600 font-medium">{errors.banner}</p>
          )}
          
          {/* Image Preview */}
          {formData.banner && !errors.banner && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
              <div className="relative h-32 w-full rounded-xl overflow-hidden border border-gray-200">
                <img
                  src={formData.banner}
                  alt="Banner preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-3">
            Blog Content
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Write your blog content here..."
            value={formData.description}
            onChange={handleChange}
            rows={12}
            className={`w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 text-gray-900 placeholder-gray-500 transition-all duration-200 hover:bg-white hover:border-gray-300 resize-none ${
              errors.description ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500'
            }`}
            disabled={isLoading}
          />
          {errors.description && (
            <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            {formData.description.length} characters (minimum 10)
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center px-6 py-4 bg-blue-600 text-white text-base font-semibold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin h-5 w-5 mr-3" />
                {initialData ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              <>
                <Save className="h-5 w-5 mr-3" />
                {submitText}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;