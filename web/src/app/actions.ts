'use server';

import { cookies } from 'next/headers';
import axios from 'axios';
import { redirect } from 'next/navigation';
import { getToken, saveToken } from '@/lib/session';
import {
    getAllUrls,
    getAnalytics,
    getUserInfo,
    shorten,
    SERVER_URL,
} from '@/lib/api';

export async function authenticate(
    mode: 'login' | 'register',
    credentials: { email: string; password: string; name?: string },
) {
    const path = mode === 'login' ? '/auth/login' : '/auth/register';
    try {
        const { data } = await axios.post(SERVER_URL + path, credentials);
        if (data.accessToken) {
            await saveToken(data.accessToken);
            return null;
        }
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message) {
            return error.response.data.message;
        }
    }
    return mode === 'login'
        ? 'Sign in failed. Please try again.'
        : 'Signup failed. Please try again.';
}

export async function restoreSession(token: string | null, required: boolean) {
    if (await getToken()) return false;
    if (token && (await getUserInfo(token))) {
        await saveToken(token);
        return true;
    }
    if (required) redirect('/sign-in');
    return false;
}

export async function endSession() {
    (await cookies()).delete('token');
    redirect('/');
}

export async function shortenUrl(url: string) {
    return shorten(url, await getToken());
}

export async function loadDashboard() {
    const token = await getToken();
    if (!token) redirect('/sign-in');

    const [userInfo, urls] = await Promise.all([
        getUserInfo(token),
        getAllUrls(token),
    ]);
    const hashes = urls.map((url) => url.shortUrl);
    const analyticsData =
        userInfo && hashes.length ? await getAnalytics(hashes, token) : [];
    return { userInfo, urls, analyticsData };
}
