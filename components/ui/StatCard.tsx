import * as React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from './Card';
import LoadingSpinner from './LoadingSpinner';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    change?: string;
    changeType?: 'increase' | 'decrease';
    isLoading: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, changeType, isLoading }) => {
    return (
        <Card className="glass-pane">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className="text-primary">{icon}</div>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        <div className="text-3xl font-bold">{value}</div>
                        {change && (
                            <p className={`text-xs mt-1 ${changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
                                {change}
                            </p>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default StatCard;