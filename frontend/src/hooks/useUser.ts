import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { User } from '@/types/auth';

const fetchUserProfile = async (): Promise<User> => {
    const response = await axiosInstance.get<User>('/auth/profile/');
    return response.data;
};

export const useUserProfile = () => {
    return useQuery<User, any>({
        queryKey: ['me'],
        queryFn: fetchUserProfile,
        retry: false, // optional: do not retry if not authenticated
    });
};
