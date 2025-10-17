import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { PlusCircle, Users, Blocks } from 'lucide-react';
import Button from '../components/ui/Button';
import { toast } from 'sonner';
import Tabs from '../components/ui/Tabs';
import { getResourcePolicies } from '../services/api';
import { Policy } from '../types';

const RBACTab: React.FC = () => {
    const mockPolicies = [
        { id: 'pol-1', name: 'Developers - Read-Only on Prod', members: 'Developers Group', resources: 'Production DBs', effect: 'Allow' },
        { id: 'pol-2', name: 'Admins - Full Access', members: 'Admins Group', resources: '*', effect: 'Allow' },
        { id: 'pol-3', name: 'Deny Public SSH', members: 'All Users', resources: 'All Servers (Port 22)', effect: 'Deny' },
    ];
    const columns = [
        { header: 'Policy Name', accessorKey: 'name' },
        { header: 'Members', accessorKey: 'members' },
        { header: 'Resources', accessorKey: 'resources' },
        { header: 'Effect', accessorKey: 'effect', render: (row: any) => (
            <span className={row.effect === 'Allow' ? 'text-green-400' : 'text-red-400'}>{row.effect}</span>
        ) },
    ];

    return <DataTable data={mockPolicies} columns={columns} isLoading={false} />;
};

const ABACTab: React.FC = () => (
    <div className="p-6 border border-dashed border-border rounded-lg text-center">
        <Blocks className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-2 text-sm font-medium text-foreground">Visual Rule Builder</h3>
        <p className="mt-1 text-sm text-muted-foreground">
            A visual builder for creating attribute-based access control (ABAC) policies is coming soon.
        </p>
        <div className="mt-4 p-4 bg-secondary/50 rounded-md text-left text-sm font-mono">
            <span className="text-purple-400">IF</span> User.Group = "SRE" <span className="text-purple-400">AND</span> Resource.Tag = "prod" <br/>
            <span className="text-purple-400">THEN</span> <span className="text-green-400">Allow</span> Action=Session:Start
        </div>
    </div>
);

const ResourcePoliciesTab: React.FC = () => {
    const [policies, setPolicies] = React.useState<Policy[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getResourcePolicies().then(data => {
            setPolicies(data);
            setIsLoading(false);
        });
    }, []);

    const columns = [
        { header: 'Policy Name', accessorKey: 'name' },
        { header: 'Applies To', accessorKey: 'members' },
        { header: 'Target', accessorKey: 'resources' },
        { header: 'Effect', accessorKey: 'effect', render: (row: Policy) => (
            <span className={row.effect === 'Allow' ? 'text-green-400' : 'text-red-400'}>{row.effect}</span>
        ) },
    ];
    return <DataTable data={policies} columns={columns} isLoading={isLoading} />;
};

const PoliciesPage: React.FC = () => {
    const tabs = [
        { label: 'RBAC', content: <RBACTab /> },
        { label: 'ABAC', content: <ABACTab /> },
        { label: 'Resource Policies', content: <ResourcePoliciesTab /> },
    ];
    
    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Policies</h1>
                    <p className="text-muted-foreground">Define and enforce fine-grained access controls.</p>
                </div>
                 <Button onClick={() => toast.info('Opening new policy form...')}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Policy
                </Button>
            </header>
            <Card className="glass-pane">
                <CardContent className="p-0">
                    <Tabs tabs={tabs} />
                </CardContent>
            </Card>
        </div>
    );
};

export default PoliciesPage;