import * as React from 'react';
import StatCard from '../components/ui/StatCard';
import Card, { CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/Card';
import { getDashboardKPIs, getOpenRisks, getRecentAuditEvents } from '../services/api';
import { AuditEvent } from '../types';
import { RotateCw, ShieldAlert, Wifi, Activity, FileWarning, Clock } from 'lucide-react';

const DashboardPage: React.FC = () => {
    const [kpis, setKpis] = React.useState<any>(null);
    const [risks, setRisks] = React.useState<any[]>([]);
    const [auditEvents, setAuditEvents] = React.useState<AuditEvent[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [kpiData, riskData, auditData] = await Promise.all([
                    getDashboardKPIs(),
                    getOpenRisks(),
                    getRecentAuditEvents()
                ]);
                setKpis(kpiData);
                setRisks(riskData);
                setAuditEvents(auditData);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, here's your security posture overview.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                <StatCard title="Rotations (7d)" value={kpis?.rotationsLast7d} icon={<RotateCw />} isLoading={loading} />
                <StatCard title="Expiring Certs" value={kpis?.expiringCerts} icon={<ShieldAlert />} isLoading={loading} />
                <StatCard title="Shadow Credentials" value={kpis?.shadowCreds} icon={<Wifi />} isLoading={loading} />
                <StatCard title="Active Sessions" value={kpis?.activeSessions} icon={<Activity />} isLoading={loading} />
                <StatCard title="DLP Flags" value={kpis?.dlpFlags} icon={<FileWarning />} isLoading={loading} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-1 glass-pane">
                    <CardHeader>
                        <CardTitle>Open Risks</CardTitle>
                        <CardDescription>High-priority items needing your attention.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       {loading ? <p>Loading...</p> : (
                         <ul className="space-y-3">
                            {risks.map(risk => (
                                <li key={risk.id} className="flex items-start gap-3">
                                    <ShieldAlert className={`mt-1 w-5 h-5 ${risk.severity === 'High' ? 'text-red-500' : 'text-yellow-500'}`} />
                                    <div>
                                        <p className="font-medium">{risk.description}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${risk.severity === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {risk.severity}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                       )}
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2 glass-pane">
                    <CardHeader>
                        <CardTitle>Recent Audit Events</CardTitle>
                        <CardDescription>A log of the latest activities across the platform.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                        {loading ? <p>Loading...</p> : auditEvents.map(event => (
                            <div key={event.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${event.result === 'Success' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                                      <Clock className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="font-medium">{event.action} by <span className="text-primary">{event.actor.name}</span></p>
                                        <p className="text-sm text-muted-foreground">Target: {event.target.name}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground">{new Date(event.timestamp).toLocaleTimeString()}</p>
                            </div>
                        ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DashboardPage;