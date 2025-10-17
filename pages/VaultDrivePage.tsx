import * as React from 'react';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { PlusCircle, UploadCloud, Dot, FileText, Upload } from 'lucide-react';
import { toast } from 'sonner';
import Tabs from '../components/ui/Tabs';
import DataTable from '../components/ui/DataTable';
import { getDlpIncidents } from '../services/api';
import { DlpIncident } from '../types';

const FileBrowserTab: React.FC = () => {
    const mockFiles = [
        { id: 'file-1', name: 'Q4_financials.docx', size: '2.1 MB', lastModified: '2 hours ago', sensitivity: 'Confidential' },
        { id: 'file-2', name: 'marketing_plan_v2.pdf', size: '5.6 MB', lastModified: '1 day ago', sensitivity: 'Internal' },
        { id: 'file-3', name: 'public_api_docs.md', size: '128 KB', lastModified: '3 days ago', sensitivity: 'Public' },
    ];
    const columns = [
        { header: 'Name', accessorKey: 'name' },
        { header: 'Size', accessorKey: 'size' },
        { header: 'Last Modified', accessorKey: 'lastModified' },
        { header: 'Sensitivity', accessorKey: 'sensitivity', render: (row: any) => (
             <span className={`px-2 py-1 text-xs rounded-full ${
                row.sensitivity === 'Confidential' ? 'bg-red-500/20 text-red-400' :
                row.sensitivity === 'Internal' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-blue-500/20 text-blue-400'
            }`}>{row.sensitivity}</span>
        ) },
    ];
    return <DataTable data={mockFiles} columns={columns} isLoading={false} />;
};

const DlpIncidentsTab: React.FC = () => {
    const [incidents, setIncidents] = React.useState<DlpIncident[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        getDlpIncidents().then(data => {
            setIncidents(data);
            setIsLoading(false);
        });
    }, []);
    
    const columns = [
        { header: 'File Name', accessorKey: 'fileName' },
        { header: 'Policy Violated', accessorKey: 'policyViolated' },
        { header: 'Severity', accessorKey: 'severity', render: (row: DlpIncident) => (
             <span className={`px-2 py-1 text-xs rounded-full ${
                row.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                row.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
            }`}>{row.severity}</span>
        )},
        { header: 'Status', accessorKey: 'status', render: (row: DlpIncident) => (
            <span className={`flex items-center ${row.status === 'Open' ? 'text-yellow-400' : 'text-green-400'}`}>
                <Dot className="mr-1" />{row.status}
            </span>
        )},
    ];
    return <DataTable data={incidents} columns={columns} isLoading={isLoading} />;
};

const VaultDrivePage: React.FC = () => {
    const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);
    const [uploadForm, setUploadForm] = React.useState({
        fileName: '',
        sensitivity: 'Internal',
        description: '',
        tags: ''
    });
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);

    const tabs = [
        { label: 'File Browser', content: <FileBrowserTab /> },
        { label: 'DLP Incidents', content: <DlpIncidentsTab /> },
        { label: 'Retention Policies', content: <p className="p-6">Manage file retention and legal hold policies here.</p> },
    ];

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setUploadForm({ ...uploadForm, fileName: file.name });
        }
    };

    const handleUploadFile = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) {
            toast.error('Please select a file to upload');
            return;
        }
        toast.success(`File "${uploadForm.fileName}" uploaded successfully!`);
        setUploadForm({ fileName: '', sensitivity: 'Internal', description: '', tags: '' });
        setSelectedFile(null);
        setIsUploadModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Vault Drive</h1>
                    <p className="text-muted-foreground">Securely store and share sensitive files and documents.</p>
                </div>
                 <Button onClick={() => setIsUploadModalOpen(true)}>
                    <UploadCloud className="mr-2 h-4 w-4" /> Upload File
                </Button>
            </header>
            <Card className="glass-pane">
                <CardContent className="p-0">
                    <Tabs tabs={tabs} />
                </CardContent>
            </Card>

            {/* Upload File Modal */}
            <Modal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
                title="Upload File"
                description="Upload a file to Vault Drive"
            >
                <form onSubmit={handleUploadFile} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Select File</label>
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                onChange={handleFileSelect}
                            />
                            <label htmlFor="file-upload" className="cursor-pointer">
                                <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                                {selectedFile ? (
                                    <div>
                                        <p className="font-medium text-primary">{selectedFile.name}</p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="text-sm">Click to browse or drag and drop</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Maximum file size: 100MB
                                        </p>
                                    </div>
                                )}
                            </label>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">File Name</label>
                        <Input
                            required
                            placeholder="document.pdf"
                            value={uploadForm.fileName}
                            onChange={(e) => setUploadForm({ ...uploadForm, fileName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Sensitivity Level</label>
                        <select
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2"
                            value={uploadForm.sensitivity}
                            onChange={(e) => setUploadForm({ ...uploadForm, sensitivity: e.target.value })}
                        >
                            <option>Public</option>
                            <option>Internal</option>
                            <option>Confidential</option>
                            <option>Highly Confidential</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Description (optional)</label>
                        <textarea
                            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 min-h-[80px]"
                            placeholder="Add a description for this file..."
                            value={uploadForm.description}
                            onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Tags (optional)</label>
                        <Input
                            placeholder="finance, quarterly, 2024"
                            value={uploadForm.tags}
                            onChange={(e) => setUploadForm({ ...uploadForm, tags: e.target.value })}
                        />
                        <p className="text-xs text-muted-foreground mt-1">Comma-separated tags</p>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                            <UploadCloud className="mr-2 h-4 w-4" />
                            Upload File
                        </Button>
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={() => setIsUploadModalOpen(false)}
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

export default VaultDrivePage;
