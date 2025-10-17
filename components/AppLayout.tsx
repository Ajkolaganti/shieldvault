import * as React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Toaster } from 'sonner';

const AppLayout: React.FC = () => {
    const [isSidebarCollapsed, setSidebarCollapsed] = React.useState(false);

    return (
        <>
            <Toaster position="bottom-right" theme="dark" richColors />
            <div className="flex h-screen bg-background text-foreground">
                <Sidebar isCollapsed={isSidebarCollapsed} setCollapsed={setSidebarCollapsed} />
                <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
                    <Topbar />
                    <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    );
};

export default AppLayout;