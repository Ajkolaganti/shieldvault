
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import LoadingSpinner from './components/ui/LoadingSpinner';
import { ThemeProvider } from './components/ThemeProvider';

// Lazy load pages for better performance
const DashboardPage = React.lazy(() => import('./pages/DashboardPage'));
const PamPage = React.lazy(() => import('./pages/PamPage'));
const SecretsPage = React.lazy(() => import('./pages/SecretsPage'));
const ClmPage = React.lazy(() => import('./pages/ClmPage'));
const PersonalVaultPage = React.lazy(() => import('./pages/PersonalVaultPage'));
const VaultDrivePage = React.lazy(() => import('./pages/VaultDrivePage'));
const MarketplacePage = React.lazy(() => import('./pages/MarketplacePage'));
const PoliciesPage = React.lazy(() => import('./pages/PoliciesPage'));
const AuditPage = React.lazy(() => import('./pages/AuditPage'));
const AdminPage = React.lazy(() => import('./pages/AdminPage'));
const DocsPage = React.lazy(() => import('./pages/DocsPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <HashRouter>
                <React.Suspense fallback={<div className="w-screen h-screen flex items-center justify-center"><LoadingSpinner size={48} /></div>}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
                        <Route path="/app" element={<AppLayout />}>
                            <Route path="dashboard" element={<DashboardPage />} />
                            <Route path="pam" element={<PamPage />} />
                            <Route path="secrets" element={<SecretsPage />} />
                            <Route path="clm" element={<ClmPage />} />
                            <Route path="personal-vault" element={<PersonalVaultPage />} />
                            <Route path="vault-drive" element={<VaultDrivePage />} />
                            <Route path="marketplace" element={<MarketplacePage />} />
                            <Route path="policies" element={<PoliciesPage />} />
                            <Route path="audit" element={<AuditPage />} />
                            <Route path="admin" element={<AdminPage />} />
                            <Route path="docs" element={<DocsPage />} />
                        </Route>
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </React.Suspense>
            </HashRouter>
        </ThemeProvider>
    );
};

export default App;