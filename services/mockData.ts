
import { User, AuditEvent, KpiData, Risk, Group, PersonalVaultItem, DlpIncident, DynamicSecretEngine, SecretScanResult, Policy } from '../types';

export const mockUsers: User[] = [
    {
        id: 'user-1',
        name: 'Alex Johnson',
        email: 'alex.j@shieldvault.com',
        role: 'Security Admin',
        status: 'Active',
        avatarUrl: `https://api.dicebear.com/8.x/lorelei/svg?seed=alex`,
    },
    {
        id: 'user-2',
        name: 'Maria Garcia',
        email: 'maria.g@shieldvault.com',
        role: 'Developer',
        status: 'Active',
        avatarUrl: `https://api.dicebear.com/8.x/lorelei/svg?seed=maria`,
    },
    {
        id: 'user-3',
        name: 'Sam Wilson',
        email: 'sam.w@shieldvault.com',
        role: 'DevOps Engineer',
        status: 'Active',
        avatarUrl: `https://api.dicebear.com/8.x/lorelei/svg?seed=sam`,
    },
     {
        id: 'user-4',
        name: 'Jane Doe',
        email: 'jane.d@shieldvault.com',
        role: 'Developer',
        status: 'Invited',
        avatarUrl: `https://api.dicebear.com/8.x/lorelei/svg?seed=jane`,
    }
];

export const mockGroups: Group[] = [
    { id: 'group-1', name: 'Developers', memberCount: 12, description: 'All application developers' },
    { id: 'group-2', name: 'Admins', memberCount: 3, description: 'Platform administrators with full access' },
    { id: 'group-3', name: 'Auditors', memberCount: 2, description: 'Read-only access for compliance' },
];

export const mockKpis: KpiData = {
    rotationsLast7d: 128,
    expiringCerts: 12,
    shadowCreds: 3,
    activeSessions: 45,
    dlpFlags: 7,
};

export const mockRisks: Risk[] = [
    { id: 'risk-1', description: 'Overly permissive IAM role found in AWS.', severity: 'High' },
    { id: 'risk-2', description: 'SSH port 22 open to the world on server-db-01.', severity: 'High' },
    { id: 'risk-3', description: 'Unused admin account "jane.doe" inactive for 90 days.', severity: 'Medium' },
    { id: 'risk-4', description: 'GitHub secret has low entropy.', severity: 'Medium' },
];

export const mockAuditEvents: AuditEvent[] = [
    { id: 'evt-1', timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(), actor: { id: 'user-2', name: 'Maria Garcia' }, action: 'Credential Access', target: { id: 'db-prod-1', name: 'Production DB', type: 'Database' }, result: 'Success', ipAddress: '192.168.1.10' },
    { id: 'evt-2', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), actor: { id: 'user-1', name: 'Alex Johnson' }, action: 'Policy Update', target: { id: 'pol-dev', name: 'Developer Access Policy', type: 'Policy' }, result: 'Success', ipAddress: '10.0.0.5' },
    { id: 'evt-3', timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(), actor: { id: 'user-3', name: 'Sam Wilson' }, action: 'Session Start', target: { id: 'srv-web-3', name: 'Web Server 03', type: 'Server' }, result: 'Success', ipAddress: '172.16.0.22' },
    { id: 'evt-4', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), actor: { id: 'user-2', name: 'Maria Garcia' }, action: 'Credential Access', target: { id: 'db-admin', name: 'Admin DB', type: 'Database' }, result: 'Failure', ipAddress: '192.168.1.10' },
    { id: 'evt-5', timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(), actor: { id: 'user-1', name: 'Alex Johnson' }, action: 'User Creation', target: { id: 'user-4', name: 'temp-user', type: 'User' }, result: 'Success', ipAddress: '10.0.0.5' },
    { id: 'evt-6', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), actor: { id: 'user-3', name: 'Sam Wilson' }, action: 'Certificate Request', target: { id: 'cert-wildcard', name: '*.example.com', type: 'Certificate' }, result: 'Success', ipAddress: '172.16.0.22' },
    { id: 'evt-7', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(), actor: { id: 'user-2', name: 'Maria Garcia' }, action: 'Secret Read', target: { id: 'api-key-stripe', name: 'Stripe API Key', type: 'Secret' }, result: 'Success', ipAddress: '192.168.1.10' },
];

export const mockPersonalVaultItems: PersonalVaultItem[] = [
    { id: 'pv-1', name: 'Google Account', type: 'Password', lastModified: '2 days ago', strength: 'Strong' },
    { id: 'pv-2', name: 'WiFi Password', type: 'Note', lastModified: '1 month ago' },
    { id: 'pv-3', name: 'Twitter / X', type: 'Password', lastModified: '5 days ago', strength: 'Weak' },
    { id: 'pv-4', name: 'GitHub', type: 'TOTP', lastModified: '1 year ago' },
    { id: 'pv-5', name: 'Bank of America', type: 'Passkey', lastModified: '3 weeks ago' },
];

export const mockDlpIncidents: DlpIncident[] = [
    { id: 'dlp-1', fileName: 'Q4_financials_draft.docx', policyViolated: 'Confidential Data', detectedOn: '3 hours ago', severity: 'High', status: 'Open' },
    { id: 'dlp-2', fileName: 'customer_ssn_list.csv', policyViolated: 'PII Detected', detectedOn: '1 day ago', severity: 'High', status: 'Open' },
    { id: 'dlp-3', fileName: 'project_phoenix_notes.pdf', policyViolated: 'Internal Data', detectedOn: '5 days ago', severity: 'Medium', status: 'Resolved' },
];

export const mockDynamicEngines: DynamicSecretEngine[] = [
    { id: 'eng-1', name: 'AWS Production', type: 'Cloud IAM', path: 'aws/prod/', status: 'Healthy' },
    { id: 'eng-2', name: 'PostgreSQL Shared DB', type: 'Database', path: 'database/prod-shared/', status: 'Healthy' },
    { id: 'eng-3', name: 'Internal PKI', type: 'PKI', path: 'pki/internal/', status: 'Healthy' },
    { id: 'eng-4', name: 'Old MongoDB', type: 'Database', path: 'database/mongo-legacy/', status: 'Degraded' },
];

export const mockScanResults: SecretScanResult[] = [
    { id: 'scan-1', location: 'github.com/org/repo/config.yml', description: 'Hardcoded AWS Access Key', severity: 'High', foundOn: '1 hour ago' },
    { id: 'scan-2', location: 'docker:latest/app/settings.py', description: 'Leaked Stripe API Token', severity: 'High', foundOn: '8 hours ago' },
    { id: 'scan-3', location: 's3://public-bucket/backup.sql', description: 'Database credentials in SQL dump', severity: 'Medium', foundOn: '2 days ago' },
];

export const mockResourcePolicies: Policy[] = [
    { id: 'rpol-1', name: 'Rotate all AWS keys every 90 days', members: 'All Credentials', resources: 'Type: AWS Key', effect: 'Allow' },
    { id: 'rpol-2', name: 'Enforce 2048-bit RSA for certificates', members: 'All Certificates', resources: 'Type: Certificate', effect: 'Allow' },
    { id: 'rpol-3', name: 'Disallow sharing of Confidential files externally', members: 'All Files', resources: 'Label: Confidential', effect: 'Deny' },
];
