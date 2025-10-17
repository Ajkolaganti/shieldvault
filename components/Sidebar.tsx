import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, NavItem } from '../constants';
import { ChevronsLeft, ChevronsRight, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
    isCollapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setCollapsed }) => {
    return (
        <aside className={`fixed top-0 left-0 h-full glass-pane flex flex-col transition-all duration-300 z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="flex items-center justify-between p-4 border-b border-border">
                {!isCollapsed && <h1 className="text-2xl font-bold text-primary">ShieldVault</h1>}
                <button onClick={() => setCollapsed(!isCollapsed)} className="p-1.5 rounded-md hover:bg-secondary focus-ring">
                    {isCollapsed ? <ChevronsRight className="w-5 h-5" /> : <ChevronsLeft className="w-5 h-5" />}
                </button>
            </div>
            <nav className="flex-1 mt-4 space-y-1 px-2">
                {NAV_ITEMS.map((item) => (
                    <NavItemLink key={item.path} item={item} isCollapsed={isCollapsed} />
                ))}
            </nav>
            <div className="p-2 border-t border-border mt-auto">
                 <NavItemLink item={{path: '#', label: 'Settings', icon: Settings}} isCollapsed={isCollapsed} />
                 <NavItemLink item={{path: '#', label: 'Logout', icon: LogOut}} isCollapsed={isCollapsed} />
            </div>
        </aside>
    );
};

const NavItemLink: React.FC<{ item: NavItem; isCollapsed: boolean }> = ({ item, isCollapsed }) => (
    <NavLink
        to={item.path}
        className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors focus-ring ${
                isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            } ${isCollapsed ? 'justify-center' : ''}`
        }
        title={isCollapsed ? item.label : undefined}
    >
        <item.icon className={`w-5 h-5 ${!isCollapsed ? 'mr-3' : ''}`} />
        {!isCollapsed && <span className="font-medium">{item.label}</span>}
    </NavLink>
);

export default Sidebar;