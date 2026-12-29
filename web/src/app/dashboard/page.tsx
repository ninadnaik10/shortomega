import { getToken } from '@/lib/session';
import RestoreSession from '@/components/RestoreSession';
import Dashboard from '@/components/dashboard/Dashboard';
import AppTheme from '@/shared-theme/AppTheme';

export default async function DashboardPage() {
    if (!(await getToken())) return <RestoreSession required />;

    return (
        <AppTheme>
            <Dashboard />
        </AppTheme>
    );
}
