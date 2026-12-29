'use client';

import { useCallback, useState, useEffect } from 'react';
import type { ShortUrl, AnalyticsData, UserInfo } from '@/lib/api';
import { loadDashboard } from '@/app/actions';

export interface DashboardUrl extends ShortUrl {
    analytics?: AnalyticsData;
}

export interface DashboardData {
    urls: DashboardUrl[];
    totalUrls: number;
    totalClicks: number;
    totalUniqueVisits: number;
    user: UserInfo | null;
}

export function useDashboardData() {
    const [data, setData] = useState<DashboardData>({
        urls: [],
        totalUrls: 0,
        totalClicks: 0,
        totalUniqueVisits: 0,
        user: null,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const { userInfo, urls, analyticsData } = await loadDashboard();

            if (!userInfo) {
                setError('User not authenticated');
                return;
            }

            const urlsWithAnalytics: DashboardUrl[] = urls.map((url) => ({
                ...url,
                analytics: analyticsData.find(
                    (data) => data.shortUrl === url.shortUrl,
                ),
            }));

            const totalUrls = urls.length;
            const totalClicks = Object.values(analyticsData).reduce(
                (sum, analytics) => sum + (analytics?.totalVisits || 0),
                0,
            );
            const totalUniqueVisits = Object.values(analyticsData).reduce(
                (sum, analytics) => sum + (analytics?.uniqueVisits || 0),
                0,
            );

            setData({
                urls: urlsWithAnalytics,
                totalUrls,
                totalClicks,
                totalUniqueVisits,
                user: userInfo,
            });
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        data,
        loading,
        error,
        refresh: fetchData,
    };
}
