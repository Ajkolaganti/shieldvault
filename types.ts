
export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Invited';
    avatarUrl: string;
}

export interface Group {
    id: string;
    name: string;
    memberCount: number;
    description: string;
}

export interface AuditEvent {
    id: string;
    timestamp: string;
    actor: {
        id: string;
        name: string;
    };
    action: string;
    target: {
        id: string;
        name: string;
        type: string;
    };
    result: 'Success' | 'Failure';
    ipAddress: string;
}

export interface KpiData {
    rotationsLast7d: number;
    expiringCerts: number;
    shadowCreds: number;
    activeSessions: number;
    dlpFlags: number;
}

export interface Risk {
    id: string;
    description: string;
    severity: 'High' | 'Medium' | 'Low';
}

export interface Credential {
    id: string;
    name: string;
    type: string;
    lastRotated: string;
    owner: string;
}

export interface Certificate {
    id: string;
    commonName: string;
    issuer: string;
    expires: string;
    status: 'Valid' | 'Expiring Soon' | 'Expired';
}

export interface PersonalVaultItem {
    id: string;
    name: string;
    type: 'Password' | 'Note' | 'File' | 'TOTP' | 'Passkey';
    lastModified: string;
    strength?: 'Weak' | 'Medium' | 'Strong';
}

export interface DlpIncident {
    id: string;
    fileName: string;
    policyViolated: string;
    detectedOn: string;
    severity: 'High' | 'Medium' | 'Low';
    status: 'Open' | 'Resolved'
}

export interface DynamicSecretEngine {
    id: string;
    name: string;
    type: 'Database' | 'Cloud IAM' | 'SSH' | 'PKI';
    path: string;
    status: 'Healthy' | 'Degraded';
}

export interface SecretScanResult {
    id: string;
    location: string;
    description: string;
    severity: 'High' | 'Medium' | 'Low';
    foundOn: string;
}

export interface Policy {
    id: string;
    name: string;
    members: string;
    resources: string;
    effect: 'Allow' | 'Deny';
}

export interface JitAccessRequest {
    id: string;
    requester: {
        id: string;
        name: string;
        email: string;
    };
    resource: string;
    reason: string;
    duration: number; // in hours
    requestedAt: string;
    status: 'Pending' | 'Approved' | 'Denied' | 'Expired';
    approver?: {
        id: string;
        name: string;
    };
    approvedAt?: string;
    expiresAt?: string;
}

export interface CredentialWithJit extends Credential {
    hasTemporaryAccess?: boolean;
    temporaryAccessExpiresAt?: string;
}
