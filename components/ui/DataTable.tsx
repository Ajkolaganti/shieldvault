import * as React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface DataTableProps {
    data: any[];
    columns: { header: string; accessorKey: string; render?: (row: any) => React.ReactNode }[];
    isLoading: boolean;
}

const DataTable: React.FC<DataTableProps> = ({ data, columns, isLoading }) => {
    if (isLoading) {
        return <div className="flex justify-center items-center h-64"><LoadingSpinner size={32}/></div>;
    }
    
    if (data.length === 0) {
        return <div className="text-center p-8 text-muted-foreground">No data available.</div>
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-secondary/50">
                    <tr>
                        {columns.map(col => <th key={col.accessorKey} className="px-6 py-3 font-medium">{col.header}</th>)}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {data.map((row, rowIndex) => (
                        <tr key={row.id || rowIndex} className="hover:bg-secondary/50 transition-colors">
                            {columns.map(col => (
                                <td key={col.accessorKey} className="px-6 py-4 whitespace-nowrap">
                                    {col.render ? col.render(row) : row[col.accessorKey]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;