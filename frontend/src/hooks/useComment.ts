import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { Comment, CreateCommentData } from '@/types/blog';

// Fetch comments for a specific blog
export const useComments = (blogId: string | number) => {
  return useQuery<Comment[]>({
    queryKey: ['comments', blogId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/blogs/${blogId}/comments/`);
      return response.data;
    },
    enabled: !!blogId,
  });
};

// Create new comment
export const useCreateComment = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Comment, Error, { blogId: number; data: CreateCommentData }>({
    mutationFn: async ({ blogId, data }) => {
      const response = await axiosInstance.post(`/blogs/${blogId}/comments/`, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['comments', variables.blogId] });
      queryClient.invalidateQueries({ queryKey: ['blog', variables.blogId] });
    },
  });
};

// Update comment
export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Comment, Error, { id: number; data: CreateCommentData; blogId: number }>({
    mutationFn: async ({ id, data }) => {
      const response = await axiosInstance.patch(`/comments/${id}/`, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['comments', variables.blogId] });
      queryClient.invalidateQueries({ queryKey: ['blog', variables.blogId] });
    },
  });
};

// Delete comment
export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  
  return useMutation<void, Error, { id: number; blogId: number }>({
    mutationFn: async ({ id }) => {
      await axiosInstance.delete(`/comments/${id}/`);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['comments', variables.blogId] });
      queryClient.invalidateQueries({ queryKey: ['blog', variables.blogId] });
    },
  });
};