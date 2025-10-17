import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { PlusCircle, TreeDeciduous, ToyBrick, ScanSearch, FileCode, Dot } from 'lucide-react';
import { toast } from 'sonner';
import Tabs from '../components/ui/Tabs';
import { getDynamicEngines, getSecretScanResults } from '../services/api';
import DataTable from '../components/ui/DataTable';
import CodeBlock from '../components/ui/CodeBlock';
import { DynamicSecretEngine, SecretScanResult } from '../types';

const INJECTION_POLICY_YAML = `
# Example vault-agent-injector annotation for Kubernetes
# This tells the injector to retrieve a secret and mount it into the pod.
#
apiVersion: v1
kind: Pod
metadata:
  name: my-app
  annotations:
    vault.hashicorp.com/agent-inject: "true"
    vault.hashicorp.com/role: "my-app-role"
    vault.hashicorp.com/agent-inject-secret-database-config.json: "secret/data/database/config"
spec:
  containers:
  - name: app
    image: my-app:latest
    volumeMounts:
    - name: vault-secrets
      mountPath: "/mnt/secrets"
      readOnly: true
  volumes:
  - name: vault-secrets
    emptyDir:
      medium: Memory
`;

const KVBrowserTab: React.FC = () => {
    const mockSecret = {
        'api_key': '********',
        'api_secret': '********',
        'environment': 'production'
    };
    return (
        <div className="flex gap-6">
            <div className="w-1/3">
                <h4 className="font-semibold mb-2">Namespaces</h4>
                <ul className="text-sm space-y-1">
                    <li className="p-2 rounded-md bg-secondary cursor-pointer">secret/</li>
                    <li className="p-2 rounded-md hover:bg-secondary/50 cursor-pointer ml-4">database/</li>
                    <li className="p-2 rounded-md hover:bg-secondary/50 cursor-pointer ml-8">prod-pg/</li>
                    <li className="p-2 rounded-md hover:bg-secondary/50 cursor-pointer ml-4">kv/</li>
                    <li className="p-2 rounded-md hover:bg-secondary/50 cursor-pointer">pki/</li>
                </ul>
            </div>
            <div className="w-2/3">
                <h4 className="font-semibold mb-2">Keys in <span className="text-primary font-mono">secret/database/prod-pg</span></h4>
                <div className="bg-secondary/50 rounded-lg p-4">
                    <pre><code>{JSON.stringify(mockSecret, null, 2)}</code></pre>
                </div>
            </div>
        </div>
    );
};

const DynamicEnginesTab: React.FC = () => {
    const [engines, setEngines] = React.useState<DynamicSecretEngine[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getDynamicEngines().then(data => {
            setEngines(data);
            setIsLoading(false);
        });
    }, []);

    const columns = [
        { header: 'Name', accessorKey: 'name' },
        { header: 'Type', accessorKey: 'type' },
        { header: 'Path', accessorKey: 'path', render: (row: DynamicSecretEngine) => <span className="font-mono">{row.path}</span> },
        { header: 'Status', accessorKey: 'status', render: (row: DynamicSecretEngine) => (
            <span className={`flex items-center ${row.status === 'Healthy' ? 'text-green-400' : 'text-yellow-400'}`}>
                <Dot className="mr-1" />{row.status}
            </span>
        )},
    ];
    
    return <DataTable data={engines} columns={columns} isLoading={isLoading} />;
};

const DiscoveryTab: React.FC = () => {
    const [results, setResults] = React.useState<SecretScanResult[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getSecretScanResults().then(data => {
            setResults(data);
            setIsLoading(false);
        });
    }, []);

     const columns = [
        { header: 'Location', accessorKey: 'location', render: (row: SecretScanResult) => <span className="font-mono">{row.location}</span> },
        { header: 'Description', accessorKey: 'description' },
        { header: 'Severity', accessorKey: 'severity', render: (row: SecretScanResult) => (
            <span className={`px-2 py-1 text-xs rounded-full ${
                row.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                row.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
            }`}>{row.severity}</span>
        )},
        { header: 'Found', accessorKey: 'foundOn' },
    ];

    return <DataTable data={results} columns={columns} isLoading={isLoading} />;
};

const InjectionPoliciesTab: React.FC = () => {
    return (
        <div>
            <p className="text-muted-foreground mb-4">
                Use annotations to seamlessly inject secrets into your Kubernetes pods or other environments at runtime. Below is an example policy for the Vault Agent Injector.
            </p>
            <CodeBlock>{INJECTION_POLICY_YAML}</CodeBlock>
        </div>
    );
};


const SecretsPage: React.FC = () => {
    const [isSecretModalOpen, setIsSecretModalOpen] = React.useState(false);
    const [secretForm, setSecretForm] = React.useState({
        path: '',
        key: '',
        value: '',
        description: ''
    });

    const tabs = [
        { label: 'KV Browser', content: <KVBrowserTab /> },
        { label: 'Dynamic Engines', content: <DynamicEnginesTab /> },
        { label: 'Discovery', content: <DiscoveryTab /> },
        { label: 'Injection Policies', content: <InjectionPoliciesTab /> },
    ];

    const handleCreateSecret = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically call an API to save the secret
        toast.success(`Secret created at path: ${secretForm.path}/${secretForm.key}`);
        setSecretForm({ path: '', key: '', value: '', description: '' });
        setIsSecretModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Secrets Hub</h1>
                    <p className="text-muted-foreground">Centrally manage and inject secrets across your environments.</p>
                </div>
                <Button onClick={() => setIsSecretModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Secret
                </Button>
            </header>
            <Card className="glass-pane">
                <CardContent className="p-0">
                    <Tabs tabs={tabs} />
                </CardContent>
            </Card>

            {/* Create Secret Modal */}
            <Modal
                isOpen={isSecretModalOpen}
                onClose={() => setIsSecretModalOpen(false)}
                title="Create New Secret"
                description="Store a new key-value secret"
            >
                <form onSubmit={handleCreateSecret} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Secret Path</label>
                        <Input
                            required
                            placeholder="e.g., secret/database"
                            value={secretForm.path}
                            onChange={(e) => setSecretForm({ ...secretForm, path: e.target.value })}
                        />
                        <p className="text-xs text-muted-foreground mt-1">The path where the secret will be stored</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Key Name</label>
                        <Input
                            required
                            placeholder="e.g., api_key"
                            value={secretForm.key}
                            onChange={(e) => setSecretForm({ ...secretForm, key: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Secret Value</label>
                        <textarea
                            required
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 min-h-[100px] font-mono text-sm"
                            placeholder="Enter secret value..."
                            value={secretForm.value}
                            onChange={(e) => setSecretForm({ ...secretForm, value: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Description (optional)</label>
                        <Input
                            placeholder="What is this secret for?"
                            value={secretForm.description}
                            onChange={(e) => setSecretForm({ ...secretForm, description: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            Create Secret
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsSecretModalOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default SecretsPage;
