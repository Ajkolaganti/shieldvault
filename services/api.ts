
import { AuditEvent, KpiData, Risk, User, Group, PersonalVaultItem, DlpIncident, DynamicSecretEngine, SecretScanResult, Policy } from '../types';
import { 
    mockAuditEvents, 
    mockKpis, 
    mockRisks,
    mockUsers,
    mockGroups,
    mockPersonalVaultItems,
    mockDlpIncidents,
    mockDynamicEngines,
    mockScanResults,
    mockResourcePolicies,
} from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getDashboardKPIs = async (): Promise<KpiData> => {
    await delay(500);
    return Promise.resolve(mockKpis);
};

export const getOpenRisks = async (): Promise<Risk[]> => {
    await delay(700);
    return Promise.resolve(mockRisks);
};

export const getRecentAuditEvents = async (): Promise<AuditEvent[]> => {
    await delay(900);
    return Promise.resolve(mockAuditEvents.slice(0, 5));
};

export const getAuditEvents = async (): Promise<AuditEvent[]> => {
    await delay(1000);
    return Promise.resolve(mockAuditEvents);
};

export const getUsers = async (): Promise<User[]> => {
    await delay(600);
    return Promise.resolve(mockUsers);
};

export const getGroups = async (): Promise<Group[]> => {
    await delay(650);
    return Promise.resolve(mockGroups);
};

export const getPersonalVaultItems = async (): Promise<PersonalVaultItem[]> => {
    await delay(400);
    return Promise.resolve(mockPersonalVaultItems);
};

export const getDlpIncidents = async (): Promise<DlpIncident[]> => {
    await delay(800);
    return Promise.resolve(mockDlpIncidents);
};

export const getDynamicEngines = async (): Promise<DynamicSecretEngine[]> => {
    await delay(550);
    return Promise.resolve(mockDynamicEngines);
};

export const getSecretScanResults = async (): Promise<SecretScanResult[]> => {
    await delay(750);
    return Promise.resolve(mockScanResults);
};

export const getResourcePolicies = async (): Promise<Policy[]> => {
    await delay(500);
    return Promise.resolve(mockResourcePolicies);
}
