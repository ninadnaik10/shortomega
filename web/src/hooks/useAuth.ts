import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authenticate } from '@/app/actions';

export default function useAuth(mode: 'login' | 'register') {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const submit = async (data: {
        email: string;
        password: string;
        name?: string;
    }) => {
        setIsLoading(true);
        setError(null);
        try {
            const message = await authenticate(mode, data);
            if (message) {
                setError(message);
                return;
            }
            try {
                localStorage.removeItem('token');
            } catch {
                // Ignore restricted browser storage.
            }
            router.push('/');
        } catch {
            setError('Authentication failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return { submit, isLoading, error };
}
