import * as React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className, ...props }) => {
    return (
        <div
            className={`rounded-2xl border border-border bg-card/50 p-6 shadow-lg transition-all hover:shadow-primary/20 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader: React.FC<CardProps> = ({ children, className, ...props }) => (
    <div className={`flex flex-col space-y-1.5 pb-4 ${className}`} {...props}>
        {children}
    </div>
);

export const CardTitle: React.FC<CardProps> = ({ children, className, ...props }) => (
    <h3 className={`text-xl font-semibold leading-none tracking-tight text-foreground ${className}`} {...props}>
        {children}
    </h3>
);

export const CardDescription: React.FC<CardProps> = ({ children, className, ...props }) => (
     <p className={`text-sm text-muted-foreground ${className}`} {...props}>
        {children}
    </p>
);

export const CardContent: React.FC<CardProps> = ({ children, className, ...props }) => (
    <div className={` ${className}`} {...props}>
        {children}
    </div>
);


export const CardFooter: React.FC<CardProps> = ({ children, className, ...props }) => (
    <div className={`flex items-center pt-4 ${className}`} {...props}>
        {children}
    </div>
);


export default Card;