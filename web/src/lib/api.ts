import axios from 'axios';

export const SERVER_URL =
    process.env.SERVER_URL ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    'http://localhost:3001';

const createAuthenticatedRequest = (token?: string) => {
    return {
        headers: {
            ...(token && { Authorization: `Bearer ${token}` }),
        },
    };
};

interface URLResponse {
    url: string;
    error?: string;
}

export interface ShortUrl {
    shortUrl: string;
    longUrl: string;
    createdAt: string;
    clickCount?: number;
}

export interface AnalyticsData {
    totalVisits: number;
    uniqueVisits: number;
    shortUrl: string;
}

export interface UserInfo {
    userId: string;
    name: string;
    email: string;
}

export async function getURL(hash: string): Promise<string | null> {
    try {
        const response = await axios.get<URLResponse>(`${SERVER_URL}/${hash}`);

        if (response.data.error) {
            console.error('API Error:', response.data.error);
            return null;
        }

        return response.data.url;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Axios error:',
                error.response?.data || error.message,
            );
        } else {
            console.error('Unexpected error:', error);
        }
        return null;
    }
}

export async function shorten(url: string, token?: string): Promise<string> {
    const response = await axios.post(
        `${SERVER_URL}/shorten`,
        { url },
        createAuthenticatedRequest(token),
    );
    return response.data.hash;
}

export async function getAllUrls(token: string): Promise<ShortUrl[]> {
    try {
        const response = await axios.get<ShortUrl[]>(
            `${SERVER_URL}/urls/get-all-urls`,
            createAuthenticatedRequest(token),
        );
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Error fetching URLs:',
                error.response?.data || error.message,
            );
        } else {
            console.error('Unexpected error:', error);
        }
        return [];
    }
}

export async function getAnalytics(
    hashes: string[],
    token: string,
): Promise<Array<AnalyticsData>> {
    try {
        const response = await axios.post(
            `${SERVER_URL}/analytics/visits`,
            hashes,
            createAuthenticatedRequest(token),
        );
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Error fetching analytics:',
                error.response?.data || error.message,
            );
        } else {
            console.error('Unexpected error:', error);
        }
        return [];
    }
}

export async function getUserInfo(token: string): Promise<UserInfo | null> {
    try {
        const response = await axios.get<UserInfo>(
            `${SERVER_URL}/auth/me`,
            createAuthenticatedRequest(token),
        );
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Error fetching user info:',
                error.response?.data || error.message,
            );
        } else {
            console.error('Unexpected error:', error);
        }
        return null;
    }
}
