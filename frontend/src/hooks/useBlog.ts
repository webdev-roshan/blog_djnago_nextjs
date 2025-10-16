import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { Blog, CreateBlogData, UpdateBlogData, BlogsResponse } from '@/types/blog';

// Fetch all blogs
export const useBlogs = () => {
  return useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: async () => {
      const response = await axiosInstance.get('/blogs/');
      return response.data;
    },
  });
};

// Fetch single blog by ID
export const useBlog = (id: string | number) => {
  return useQuery<Blog>({
    queryKey: ['blog', id],
    queryFn: async () => {
      const response = await axiosInstance.get(`/blogs/${id}/`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Create new blog
export const useCreateBlog = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Blog, Error, CreateBlogData>({
    mutationFn: async (blogData) => {
      const response = await axiosInstance.post('/blogs/', blogData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};

// Update blog
export const useUpdateBlog = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Blog, Error, { id: number; data: UpdateBlogData }>({
    mutationFn: async ({ id, data }) => {
      const response = await axiosInstance.patch(`/blogs/${id}/`, data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      queryClient.invalidateQueries({ queryKey: ['blog', data.id] });
    },
  });
};

// Delete blog
export const useDeleteBlog = () => {
  const queryClient = useQueryClient();
  
  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await axiosInstance.delete(`/blogs/${id}/`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};