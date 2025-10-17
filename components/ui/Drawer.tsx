import * as React from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: React.ReactNode;
    side?: 'left' | 'right';
}

const Drawer: React.FC<DrawerProps> = ({ 
    isOpen, 
    onClose, 
    title, 
    description, 
    children,
    side = 'right'
}) => {
    React.useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const slideDirection = side === 'right' 
        ? 'animate-in slide-in-from-right' 
        : 'animate-in slide-in-from-left';

    return (
        <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />
            
            {/* Drawer */}
            <div className={`relative ml-auto w-full max-w-md bg-card border-l border-border shadow-2xl flex flex-col ${slideDirection} duration-300`}>
                {/* Header */}
                <div className="flex items-start justify-between p-6 border-b border-border">
                    <div>
                        <h2 className="text-2xl font-bold">{title}</h2>
                        {description && (
                            <p className="text-sm text-muted-foreground mt-1">{description}</p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-secondary transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                
                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Drawer;

