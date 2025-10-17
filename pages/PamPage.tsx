import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Drawer from '../components/ui/Drawer';
import { PlusCircle, Clock, CheckCircle, XCircle, Timer } from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import { toast } from 'sonner';
import { JitAccessRequest, CredentialWithJit } from '../types';

const PamPage: React.FC = () => {
    const [isCredentialModalOpen, setIsCredentialModalOpen] = React.useState(false);
    const [isJitRequestModalOpen, setIsJitRequestModalOpen] = React.useState(false);
    const [isApprovalDrawerOpen, setIsApprovalDrawerOpen] = React.useState(false);
    const [selectedRequest, setSelectedRequest] = React.useState<JitAccessRequest | null>(null);
    
    // Mock data with JIT status
    const [credentials, setCredentials] = React.useState<CredentialWithJit[]>([
        { 
            id: 'cred-1', 
            name: 'AWS Production Root', 
            type: 'API Key', 
            lastRotated: '2 weeks ago', 
            owner: 'DevOps',
            hasTemporaryAccess: true,
            temporaryAccessExpiresAt: 'in 2 hours'
        },
        { 
            id: 'cred-2', 
            name: 'PostgreSQL Admin', 
            type: 'Password', 
            lastRotated: '3 months ago', 
            owner: 'Database Admins' 
        },
        { 
            id: 'cred-3', 
            name: 'GitHub Org Token', 
            type: 'OAuth Token', 
            lastRotated: '1 day ago', 
            owner: 'CI/CD' 
        },
    ]);

    const [jitRequests, setJitRequests] = React.useState<JitAccessRequest[]>([
        {
            id: 'jit-1',
            requester: {
                id: 'user-1',
                name: 'John Doe',
                email: 'john@company.com'
            },
            resource: 'PostgreSQL Admin',
            reason: 'Need to investigate production database issue',
            duration: 2,
            requestedAt: '5 minutes ago',
            status: 'Pending'
        },
        {
            id: 'jit-2',
            requester: {
                id: 'user-2',
                name: 'Jane Smith',
                email: 'jane@company.com'
            },
            resource: 'AWS Production Root',
            reason: 'Emergency deployment required',
            duration: 1,
            requestedAt: '10 minutes ago',
            status: 'Approved',
            approver: {
                id: 'admin-1',
                name: 'Admin User'
            },
            approvedAt: '8 minutes ago',
            expiresAt: 'in 52 minutes'
        }
    ]);

    const [credentialForm, setCredentialForm] = React.useState({
        name: '',
        type: 'API Key',
        username: '',
        password: ''
    });

    const [jitRequestForm, setJitRequestForm] = React.useState({
        resource: '',
        reason: '',
        duration: '2'
    });

    const columns = [
        { header: 'Name', accessorKey: 'name' },
        { header: 'Type', accessorKey: 'type' },
        { header: 'Last Rotated', accessorKey: 'lastRotated' },
        { header: 'Owner', accessorKey: 'owner' },
        { 
            header: 'Status', 
            accessorKey: 'hasTemporaryAccess',
            render: (row: CredentialWithJit) => (
                row.hasTemporaryAccess ? (
                    <Badge variant="temporary">
                        <Timer className="w-3 h-3 mr-1" />
                        Temp Access ({row.temporaryAccessExpiresAt})
                    </Badge>
                ) : (
                    <Badge variant="default">Standard</Badge>
                )
            )
        },
        {
            header: 'Actions',
            accessorKey: 'id',
            render: (row: CredentialWithJit) => (
                <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => {
                        setJitRequestForm({ ...jitRequestForm, resource: row.name });
                        setIsJitRequestModalOpen(true);
                    }}
                >
                    <Clock className="w-3 h-3 mr-1" />
                    Request Access
                </Button>
            )
        }
    ];

    const requestColumns = [
        { 
            header: 'Requester', 
            accessorKey: 'requester',
            render: (row: JitAccessRequest) => (
                <div>
                    <div className="font-medium">{row.requester.name}</div>
                    <div className="text-xs text-muted-foreground">{row.requester.email}</div>
                </div>
            )
        },
        { header: 'Resource', accessorKey: 'resource' },
        { header: 'Duration', accessorKey: 'duration', render: (row: JitAccessRequest) => `${row.duration}h` },
        { header: 'Requested', accessorKey: 'requestedAt' },
        { 
            header: 'Status', 
            accessorKey: 'status',
            render: (row: JitAccessRequest) => {
                const variants = {
                    'Pending': 'warning',
                    'Approved': 'success',
                    'Denied': 'error',
                    'Expired': 'default'
                } as const;
                return <Badge variant={variants[row.status]}>{row.status}</Badge>;
            }
        },
        {
            header: 'Actions',
            accessorKey: 'id',
            render: (row: JitAccessRequest) => (
                row.status === 'Pending' ? (
                    <Button 
                        size="sm" 
                        variant="secondary"
                        onClick={() => {
                            setSelectedRequest(row);
                            setIsApprovalDrawerOpen(true);
                        }}
                    >
                        Review
                    </Button>
                ) : null
            )
        }
    ];

    const handleAddCredential = (e: React.FormEvent) => {
        e.preventDefault();
        const newCredential: CredentialWithJit = {
            id: `cred-${credentials.length + 1}`,
            name: credentialForm.name,
            type: credentialForm.type,
            lastRotated: 'Just now',
            owner: 'Current User'
        };
        setCredentials([...credentials, newCredential]);
        setCredentialForm({ name: '', type: 'API Key', username: '', password: '' });
        setIsCredentialModalOpen(false);
        toast.success('Credential added successfully!');
    };

    const handleRequestJitAccess = (e: React.FormEvent) => {
        e.preventDefault();
        const newRequest: JitAccessRequest = {
            id: `jit-${jitRequests.length + 1}`,
            requester: {
                id: 'current-user',
                name: 'Current User',
                email: 'current@company.com'
            },
            resource: jitRequestForm.resource,
            reason: jitRequestForm.reason,
            duration: parseInt(jitRequestForm.duration),
            requestedAt: 'Just now',
            status: 'Pending'
        };
        setJitRequests([newRequest, ...jitRequests]);
        setJitRequestForm({ resource: '', reason: '', duration: '2' });
        setIsJitRequestModalOpen(false);
        toast.success('JIT access request submitted!');
    };

    const handleApproveRequest = () => {
        if (!selectedRequest) return;
        
        setJitRequests(jitRequests.map(req => 
            req.id === selectedRequest.id 
                ? {
                    ...req,
                    status: 'Approved',
                    approver: { id: 'admin', name: 'Admin User' },
                    approvedAt: 'Just now',
                    expiresAt: `in ${req.duration} hours`
                }
                : req
        ));

        // Grant temporary access to the credential
        setCredentials(credentials.map(cred =>
            cred.name === selectedRequest.resource
                ? {
                    ...cred,
                    hasTemporaryAccess: true,
                    temporaryAccessExpiresAt: `in ${selectedRequest.duration} hours`
                }
                : cred
        ));

        setIsApprovalDrawerOpen(false);
        setSelectedRequest(null);
        toast.success('Access request approved!');
    };

    const handleDenyRequest = () => {
        if (!selectedRequest) return;
        
        setJitRequests(jitRequests.map(req => 
            req.id === selectedRequest.id 
                ? { ...req, status: 'Denied' }
                : req
        ));

        setIsApprovalDrawerOpen(false);
        setSelectedRequest(null);
        toast.info('Access request denied.');
    };

    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Privileged Access Management</h1>
                    <p className="text-muted-foreground">Manage privileged access, credentials, and JIT workflows.</p>
                </div>
                <Button onClick={() => setIsCredentialModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Credential
                </Button>
            </header>

            {/* JIT Access Requests */}
            <Card className="glass-pane border-accent/30">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-accent" />
                                JIT Access Requests
                            </CardTitle>
                            <CardDescription>Just-In-Time access requests pending approval.</CardDescription>
                        </div>
                        <Button 
                            variant="secondary" 
                            size="sm"
                            onClick={() => setIsJitRequestModalOpen(true)}
                        >
                            <Clock className="mr-2 h-4 w-4" /> Request Access
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <DataTable data={jitRequests} columns={requestColumns} isLoading={false} />
                </CardContent>
            </Card>

            {/* Credential Vault */}
            <Card className="glass-pane">
                <CardHeader>
                    <CardTitle>Credential Vault</CardTitle>
                    <CardDescription>All managed credentials and secrets.</CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable data={credentials} columns={columns} isLoading={false} />
                </CardContent>
            </Card>

            {/* Add Credential Modal */}
            <Modal
                isOpen={isCredentialModalOpen}
                onClose={() => setIsCredentialModalOpen(false)}
                title="Add New Credential"
                description="Store a new credential in the vault"
            >
                <form onSubmit={handleAddCredential} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Credential Name</label>
                        <Input
                            required
                            placeholder="e.g., Production Database"
                            value={credentialForm.name}
                            onChange={(e) => setCredentialForm({ ...credentialForm, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Type</label>
                        <select
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                            value={credentialForm.type}
                            onChange={(e) => setCredentialForm({ ...credentialForm, type: e.target.value })}
                        >
                            <option>API Key</option>
                            <option>Password</option>
                            <option>OAuth Token</option>
                            <option>SSH Key</option>
                            <option>Certificate</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Username (optional)</label>
                        <Input
                            placeholder="Username"
                            value={credentialForm.username}
                            onChange={(e) => setCredentialForm({ ...credentialForm, username: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Password/Secret</label>
                        <Input
                            required
                            type="password"
                            placeholder="••••••••"
                            value={credentialForm.password}
                            onChange={(e) => setCredentialForm({ ...credentialForm, password: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            Add Credential
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsCredentialModalOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* JIT Access Request Modal */}
            <Modal
                isOpen={isJitRequestModalOpen}
                onClose={() => setIsJitRequestModalOpen(false)}
                title="Request JIT Access"
                description="Request temporary access to a privileged credential"
            >
                <form onSubmit={handleRequestJitAccess} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Resource/Credential</label>
                        <select
                            required
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                            value={jitRequestForm.resource}
                            onChange={(e) => setJitRequestForm({ ...jitRequestForm, resource: e.target.value })}
                        >
                            <option value="">Select a credential...</option>
                            {credentials.map(cred => (
                                <option key={cred.id} value={cred.name}>{cred.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Access Duration (hours)</label>
                        <select
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                            value={jitRequestForm.duration}
                            onChange={(e) => setJitRequestForm({ ...jitRequestForm, duration: e.target.value })}
                        >
                            <option value="1">1 hour</option>
                            <option value="2">2 hours</option>
                            <option value="4">4 hours</option>
                            <option value="8">8 hours</option>
                            <option value="24">24 hours</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Justification</label>
                        <textarea
                            required
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 min-h-[100px]"
                            placeholder="Explain why you need access to this credential..."
                            value={jitRequestForm.reason}
                            onChange={(e) => setJitRequestForm({ ...jitRequestForm, reason: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            <Clock className="mr-2 h-4 w-4" />
                            Submit Request
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsJitRequestModalOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Approval Drawer */}
            <Drawer
                isOpen={isApprovalDrawerOpen}
                onClose={() => setIsApprovalDrawerOpen(false)}
                title="Review Access Request"
                description="Approve or deny this JIT access request"
            >
                {selectedRequest && (
                    <div className="space-y-6">
                        <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
                            <div>
                                <div className="text-sm text-muted-foreground">Requester</div>
                                <div className="font-semibold">{selectedRequest.requester.name}</div>
                                <div className="text-sm text-muted-foreground">{selectedRequest.requester.email}</div>
                            </div>
                            <div>
                                <div className="text-sm text-muted-foreground">Resource</div>
                                <div className="font-semibold">{selectedRequest.resource}</div>
                            </div>
                            <div>
                                <div className="text-sm text-muted-foreground">Duration</div>
                                <div className="font-semibold">{selectedRequest.duration} hours</div>
                            </div>
                            <div>
                                <div className="text-sm text-muted-foreground">Requested</div>
                                <div className="font-semibold">{selectedRequest.requestedAt}</div>
                            </div>
                        </div>

                        <div>
                            <div className="text-sm font-medium mb-2">Justification</div>
                            <div className="bg-secondary/50 rounded-lg p-4 text-sm">
                                {selectedRequest.reason}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <Button 
                                onClick={handleApproveRequest}
                                className="w-full bg-green-600 hover:bg-green-700"
                            >
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Approve Access
                            </Button>
                            <Button 
                                onClick={handleDenyRequest}
                                variant="secondary"
                                className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10"
                            >
                                <XCircle className="mr-2 h-4 w-4" />
                                Deny Access
                            </Button>
                        </div>
                    </div>
                )}
            </Drawer>
        </div>
    );
};

export default PamPage;
