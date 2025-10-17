import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { PlusCircle, HeartPulse, Sparkles, KeyRound } from 'lucide-react';
import { toast } from 'sonner';
import Tabs from '../components/ui/Tabs';
import DataTable from '../components/ui/DataTable';
import { getPersonalVaultItems } from '../services/api';
import { PersonalVaultItem } from '../types';

const PasswordsTab: React.FC = () => {
    const [items, setItems] = React.useState<PersonalVaultItem[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getPersonalVaultItems().then(data => {
            setItems(data.filter(i => i.type === 'Password' || i.type === 'Passkey' || i.type === 'TOTP'));
            setIsLoading(false);
        });
    }, []);

    const columns = [
        { header: 'Name', accessorKey: 'name' },
        { header: 'Type', accessorKey: 'type' },
        { header: 'Strength', accessorKey: 'strength', render: (row: PersonalVaultItem) => (
            row.strength ? <span className={row.strength === 'Weak' ? 'text-red-400' : row.strength === 'Strong' ? 'text-green-400' : 'text-yellow-400'}>{row.strength}</span> : 'N/A'
        ) },
        { header: 'Last Modified', accessorKey: 'lastModified' },
    ];
    
    return <DataTable data={items} columns={columns} isLoading={isLoading} />;
};


const HygieneCoach: React.FC = () => {
    return (
        <Card className="bg-gradient-to-br from-accent/20 to-background">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <HeartPulse className="text-accent"/>
                    Hygiene Coach
                </CardTitle>
                <CardDescription>Improve your personal security posture.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                    <div>
                        <p className="font-semibold">1 Weak Password</p>
                        <p className="text-xs text-muted-foreground">Found in your vault.</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => toast.info('Fixing weak password...')}>Fix Now</Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                    <div>
                        <p className="font-semibold">No Reused Passwords</p>
                         <p className="text-xs text-muted-foreground">Keep up the good work!</p>
                    </div>
                     <Sparkles className="w-5 h-5 text-green-400"/>
                </div>
            </CardContent>
        </Card>
    );
};


const PersonalVaultPage: React.FC = () => {
    const [isAddItemModalOpen, setIsAddItemModalOpen] = React.useState(false);
    const [itemForm, setItemForm] = React.useState({
        name: '',
        type: 'Password',
        username: '',
        password: '',
        url: '',
        notes: ''
    });

    const tabs = [
        { label: 'All Items', content: <PasswordsTab /> },
        { label: 'Passwords', content: <p className="p-6">Password items would be filtered here.</p> },
        { label: 'Notes', content: <p className="p-6">Secure notes would be listed here.</p> },
        { label: 'Files', content: <p className="p-6">Encrypted files would be listed here.</p> },
    ];

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success(`${itemForm.type} "${itemForm.name}" added to your vault!`);
        setItemForm({ name: '', type: 'Password', username: '', password: '', url: '', notes: '' });
        setIsAddItemModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Personal Vault</h1>
                    <p className="text-muted-foreground">Your secure space for personal credentials and notes.</p>
                </div>
                <Button onClick={() => setIsAddItemModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                </Button>
            </header>
            
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                     <Card className="glass-pane">
                        <CardContent className="p-0">
                            <Tabs tabs={tabs} />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                   <HygieneCoach />
                </div>
            </div>

            {/* Add Item Modal */}
            <Modal
                isOpen={isAddItemModalOpen}
                onClose={() => setIsAddItemModalOpen(false)}
                title="Add Vault Item"
                description="Store a new item in your personal vault"
            >
                <form onSubmit={handleAddItem} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Item Type</label>
                        <select
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                            value={itemForm.type}
                            onChange={(e) => setItemForm({ ...itemForm, type: e.target.value })}
                        >
                            <option>Password</option>
                            <option>Note</option>
                            <option>File</option>
                            <option>TOTP</option>
                            <option>Passkey</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Name</label>
                        <Input
                            required
                            placeholder="e.g., Gmail Account"
                            value={itemForm.name}
                            onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                        />
                    </div>
                    {itemForm.type === 'Password' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium mb-2">Username/Email</label>
                                <Input
                                    placeholder="username@example.com"
                                    value={itemForm.username}
                                    onChange={(e) => setItemForm({ ...itemForm, username: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Password</label>
                                <Input
                                    required
                                    type="password"
                                    placeholder="••••••••"
                                    value={itemForm.password}
                                    onChange={(e) => setItemForm({ ...itemForm, password: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Website URL (optional)</label>
                                <Input
                                    type="url"
                                    placeholder="https://example.com"
                                    value={itemForm.url}
                                    onChange={(e) => setItemForm({ ...itemForm, url: e.target.value })}
                                />
                            </div>
                        </>
                    )}
                    <div>
                        <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                        <textarea
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 min-h-[80px]"
                            placeholder="Additional notes..."
                            value={itemForm.notes}
                            onChange={(e) => setItemForm({ ...itemForm, notes: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            Add Item
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsAddItemModalOpen(false)}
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

export default PersonalVaultPage;
