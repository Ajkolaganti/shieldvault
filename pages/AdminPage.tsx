import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import { getUsers, getGroups } from '../services/api';
import { User, Group } from '../types';
import DataTable from '../components/ui/DataTable';
import Button from '../components/ui/Button';
import { PlusCircle, Dot } from 'lucide-react';
import { toast } from 'sonner';
import Input from '../components/ui/Input';

const UsersTab: React.FC = () => {
    const [users, setUsers] = React.useState<User[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getUsers().then(data => {
            setUsers(data);
            setIsLoading(false);
        });
    }, []);

    const columns = [
        { header: 'Name', accessorKey: 'name', render: (row: User) => (
            <div className="flex items-center gap-3">
                <img src={row.avatarUrl} alt={row.name} className="w-8 h-8 rounded-full" />
                <div>
                    <p className="font-medium">{row.name}</p>
                    <p className="text-xs text-muted-foreground">{row.email}</p>
                </div>
            </div>
        ) },
        { header: 'Role', accessorKey: 'role' },
        { header: 'Status', accessorKey: 'status', render: (row: User) => (
            <span className={`flex items-center ${row.status === 'Active' ? 'text-green-400' : 'text-yellow-400'}`}>
                <Dot className="mr-1" />{row.status}
            </span>
        )},
    ];

    return (
        <div>
            <div className="flex justify-end mb-4">
                <Button onClick={() => toast.info('Opening invite user form...')}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Invite User
                </Button>
            </div>
            <DataTable data={users} columns={columns} isLoading={isLoading} />
        </div>
    );
};

const GroupsTab: React.FC = () => {
    const [groups, setGroups] = React.useState<Group[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);
    
    React.useEffect(() => {
        getGroups().then(data => {
            setGroups(data);
            setIsLoading(false);
        });
    }, []);

    const columns = [
        { header: 'Group Name', accessorKey: 'name' },
        { header: 'Description', accessorKey: 'description' },
        { header: 'Members', accessorKey: 'memberCount' },
    ];
    
    return (
         <div>
            <div className="flex justify-end mb-4">
                <Button onClick={() => toast.info('Opening new group form...')}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Group
                </Button>
            </div>
            <DataTable data={groups} columns={columns} isLoading={isLoading} />
        </div>
    );
};

const SsoTab: React.FC = () => (
    <div className="space-y-6 max-w-2xl">
        <Card>
            <CardHeader>
                <CardTitle>OIDC Configuration</CardTitle>
                <CardDescription>Connect to an OpenID Connect identity provider like Okta or Azure AD.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div>
                    <label className="text-sm font-medium">Issuer URL</label>
                    <Input defaultValue="https://dev-12345.okta.com" />
                </div>
                 <div>
                    <label className="text-sm font-medium">Client ID</label>
                    <Input defaultValue="0oa1b2c3d4e5f6g7h8i9" />
                </div>
                 <div>
                    <label className="text-sm font-medium">Client Secret</label>
                    <Input type="password" defaultValue="supersecret" />
                </div>
                <Button onClick={() => toast.success('SSO settings saved!')}>Save Configuration</Button>
            </CardContent>
        </Card>
    </div>
);


const AdminPage: React.FC = () => {
    const tabs = [
        { label: 'Users', content: <UsersTab /> },
        { label: 'Groups', content: <GroupsTab /> },
        { label: 'SSO/OIDC', content: <SsoTab /> },
        { label: 'Billing', content: <div className="p-6">View your subscription and payment history.</div> },
        { label: 'System Settings', content: <div className="p-6">Configure global platform settings.</div> },
    ];
    
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold">Admin</h1>
                <p className="text-muted-foreground">Manage platform settings, users, and billing.</p>
            </header>
            <Card className="glass-pane">
                <CardContent className="p-0">
                   <Tabs tabs={tabs} />
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminPage;