
import * as React from 'react';
import {
    Shield,
    KeyRound,
    Lock,
    FileLock2,
    Store,
    BookCopy,
    GanttChartSquare,
    Users,
    FileText,
    LayoutDashboard,
    Wallet
} from 'lucide-react';

export interface NavItem {
    path: string;
    label: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export const NAV_ITEMS: NavItem[] = [
    { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/app/pam', label: 'Password Management', icon: Shield },
    { path: '/app/secrets', label: 'Secrets Hub', icon: KeyRound },
    { path: '/app/clm', label: 'Certificate Lifecycle', icon: FileLock2 },
    { path: '/app/personal-vault', label: 'Personal Vault', icon: Wallet },
    { path: '/app/vault-drive', label: 'Vault Drive', icon: BookCopy },
    { path: '/app/marketplace', label: 'Marketplace', icon: Store },
    { path: '/app/policies', label: 'Policies', icon: GanttChartSquare },
    { path: '/app/audit', label: 'Audit & Reports', icon: FileText },
    { path: '/app/admin', label: 'Admin', icon: Users },
    { path: '/app/docs', label: 'Docs', icon: BookCopy },
];