import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { toast } from 'sonner';

const integrations = [
    { name: 'AWS', description: 'Manage IAM roles and secrets.', category: 'Cloud' },
    { name: 'Okta', description: 'Sync users and groups for access control.', category: 'Identity' },
    { name: 'GitHub', description: 'Rotate repository secrets and deploy keys.', category: 'DevOps' },
    { name: 'Kubernetes', description: 'Inject secrets into your pods securely.', category: 'Infrastructure' },
    { name: 'Salesforce', description: 'Manage API user credentials.', category: 'SaaS' },
    { name: 'Jenkins', description: 'Provide credentials to CI/CD pipelines.', category: 'DevOps' },
];

const MarketplacePage: React.FC = () => {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold">Marketplace</h1>
                <p className="text-muted-foreground">Extend ShieldVault with powerful integrations.</p>
            </header>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {integrations.map(int => (
                    <Card key={int.name} className="flex flex-col">
                        <CardHeader>
                            <CardTitle>{int.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{int.description}</p>
                        </CardContent>
                        <CardFooter className="justify-between items-center">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{int.category}</span>
                            <Button variant="secondary" size="sm" onClick={() => toast.info(`Configuring ${int.name}...`)}>Configure</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default MarketplacePage;