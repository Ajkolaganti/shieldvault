import * as React from 'react';
import { getAuditEvents } from '../services/api';
import { AuditEvent } from '../types';
import Card, { CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';

const AuditPage: React.FC = () => {
    const [events, setEvents] = React.useState<AuditEvent[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const data = await getAuditEvents();
            setEvents(data);
            setLoading(false);
        };
        loadData();
    }, []);

    const columns = [
        { header: 'Timestamp', accessorKey: 'timestamp', render: (row: AuditEvent) => new Date(row.timestamp).toLocaleString() },
        { header: 'Actor', accessorKey: 'actor', render: (row: AuditEvent) => row.actor.name },
        { header: 'Action', accessorKey: 'action' },
        { header: 'Target', accessorKey: 'target', render: (row: AuditEvent) => row.target.name },
        { header: 'Result', accessorKey: 'result', render: (row: AuditEvent) => (
            <span className={row.result === 'Success' ? 'text-green-400' : 'text-red-400'}>{row.result}</span>
        ) },
        { header: 'IP Address', accessorKey: 'ipAddress' },
    ];

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold">Audit & Reports</h1>
                <p className="text-muted-foreground">Review all activities and generate compliance reports.</p>
            </header>

            <Card className="glass-pane">
                <CardHeader>
                    <CardTitle>Unified Audit Log</CardTitle>
                    <CardDescription>A complete, immutable log of all events.</CardDescription>
                </CardHeader>
                <CardContent>
                     <DataTable data={events} columns={columns} isLoading={loading} />
                </CardContent>
            </Card>
        </div>
    );
};

export default AuditPage;