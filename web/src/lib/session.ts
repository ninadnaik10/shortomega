import { cookies } from 'next/headers';

export async function getToken() {
    return (await cookies()).get('token')?.value;
}

export async function saveToken(token: string) {
    (await cookies()).set('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 24 * 60 * 60,
    });
}
