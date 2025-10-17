import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { PlusCircle } from 'lucide-react';
import { toast } from 'sonner';

const ClmPage: React.FC = () => {
    const [isCertModalOpen, setIsCertModalOpen] = React.useState(false);
    const [certForm, setCertForm] = React.useState({
        commonName: '',
        organization: '',
        country: '',
        validityDays: '365',
        keyType: 'RSA 2048',
        sans: ''
    });

    const mockCertificates = [
        { id: 'cert-1', commonName: '*.shieldvault.com', issuer: 'Let\'s Encrypt', expires: 'in 80 days', status: 'Valid' },
        { id: 'cert-2', commonName: 'api.internal', issuer: 'Internal CA', expires: 'in 12 days', status: 'Expiring Soon' },
        { id: 'cert-3', commonName: 'db.prod.local', issuer: 'Internal CA', expires: 'in 2 years', status: 'Valid' },
        { id: 'cert-4', commonName: 'expired.example.com', issuer: 'GoDaddy', expires: '2 months ago', status: 'Expired' },
    ];

    const columns = [
        { header: 'Common Name', accessorKey: 'commonName' },
        { header: 'Issuer', accessorKey: 'issuer' },
        { header: 'Expires', accessorKey: 'expires' },
        { header: 'Status', accessorKey: 'status', render: (row: any) => {
            const statusClasses = {
                'Valid': 'text-green-400',
                'Expiring Soon': 'text-yellow-400',
                'Expired': 'text-red-400'
            };
            return <span className={statusClasses[row.status as keyof typeof statusClasses] || ''}>{row.status}</span>
        }},
    ];

    const handleIssueCertificate = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success(`Certificate for "${certForm.commonName}" is being issued...`);
        setCertForm({ commonName: '', organization: '', country: '', validityDays: '365', keyType: 'RSA 2048', sans: '' });
        setIsCertModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                 <div>
                    <h1 className="text-4xl font-bold">Certificate Lifecycle Management</h1>
                    <p className="text-muted-foreground">Discover, manage, and automate your public and private certificates.</p>
                </div>
                <Button onClick={() => setIsCertModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Issue Certificate
                </Button>
            </header>
             <Card className="glass-pane">
                 <CardHeader>
                    <CardTitle>Certificate Inventory</CardTitle>
                    <CardDescription>All discovered and managed SSL/TLS certificates.</CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable data={mockCertificates} columns={columns} isLoading={false} />
                </CardContent>
            </Card>

            {/* Issue Certificate Modal */}
            <Modal
                isOpen={isCertModalOpen}
                onClose={() => setIsCertModalOpen(false)}
                title="Issue New Certificate"
                description="Generate a new SSL/TLS certificate"
                size="lg"
            >
                <form onSubmit={handleIssueCertificate} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium mb-2">Common Name (CN)</label>
                            <Input
                                required
                                placeholder="e.g., *.example.com or api.example.com"
                                value={certForm.commonName}
                                onChange={(e) => setCertForm({ ...certForm, commonName: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground mt-1">The primary domain for this certificate</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Organization</label>
                            <Input
                                required
                                placeholder="Your Company Inc."
                                value={certForm.organization}
                                onChange={(e) => setCertForm({ ...certForm, organization: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Country Code</label>
                            <Input
                                required
                                placeholder="US"
                                maxLength={2}
                                value={certForm.country}
                                onChange={(e) => setCertForm({ ...certForm, country: e.target.value.toUpperCase() })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Validity Period (days)</label>
                            <select
                                className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                                value={certForm.validityDays}
                                onChange={(e) => setCertForm({ ...certForm, validityDays: e.target.value })}
                            >
                                <option value="90">90 days</option>
                                <option value="365">1 year</option>
                                <option value="730">2 years</option>
                                <option value="1095">3 years</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Key Type</label>
                            <select
                                className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                                value={certForm.keyType}
                                onChange={(e) => setCertForm({ ...certForm, keyType: e.target.value })}
                            >
                                <option>RSA 2048</option>
                                <option>RSA 4096</option>
                                <option>ECDSA P-256</option>
                                <option>ECDSA P-384</option>
                            </select>
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium mb-2">Subject Alternative Names (SANs)</label>
                            <textarea
                                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 min-h-[80px] font-mono text-sm"
                                placeholder="api.example.com&#10;www.example.com&#10;example.com"
                                value={certForm.sans}
                                onChange={(e) => setCertForm({ ...certForm, sans: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground mt-1">One domain per line</p>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            Issue Certificate
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsCertModalOpen(false)}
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

export default ClmPage;
