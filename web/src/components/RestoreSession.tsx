'use client';

import { useEffect } from 'react';
import { restoreSession } from '@/app/actions';

function readLegacyToken() {
    try {
        return localStorage.getItem('token');
    } catch {
        return null;
    }
}

function clearLegacyToken() {
    try {
        localStorage.removeItem('token');
    } catch {
        // Ignore restricted browser storage.
    }
}

// Migrate sessions issued before the switch to HttpOnly cookies.
export default function RestoreSession({ required = false }) {
    useEffect(() => {
        const token = readLegacyToken();
        if (token || required) {
            restoreSession(token, required)
                .then(() => {
                    if (token) clearLegacyToken();
                })
                .catch(() => {});
        }
    }, [required]);

    return null;
}
