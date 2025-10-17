
import * as React from 'react';
import { Search, Bell, ChevronDown, Contrast } from 'lucide-react';
import { mockUsers } from '../services/mockData';
import { useTheme } from './ThemeProvider';

const Topbar: React.FC = () => {
    const user = mockUsers[0];
    const { theme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'high-contrast' : 'dark');
    };

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 lg:px-8 border-b border-border glass-pane">
            {/* Breadcrumbs could go here */}
            <div></div>
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 p-2 text-sm border rounded-md border-border text-muted-foreground hover:bg-secondary">
                    <Search className="w-4 h-4" />
                    <span>Search...</span>
                    <span className="text-xs p-1 bg-muted rounded-sm">Ctrl+K</span>
                </button>
                <button className="p-2 rounded-full hover:bg-secondary focus-ring">
                    <Bell className="w-5 h-5" />
                </button>
                <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-secondary focus-ring"
                    aria-label="Toggle theme"
                    title="Toggle high contrast mode"
                >
                    <Contrast className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3">
                    <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full" />
                    <div className="hidden text-sm md:block">
                        <p className="font-semibold text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.role}</p>
                    </div>
                     <button className="p-1 rounded-full hover:bg-secondary focus-ring">
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Topbar;