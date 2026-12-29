import { getToken } from '@/lib/session';
import Home from '@/app/home';
import AppTheme from '@/shared-theme/AppTheme';
import { Provider } from 'jotai';

export default async function RootPage() {
    const signedIn = Boolean(await getToken());
    return (
        <Provider>
            <AppTheme>
                <Home signedIn={signedIn} />
            </AppTheme>
        </Provider>
    );
}
