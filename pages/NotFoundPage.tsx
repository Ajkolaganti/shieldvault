import * as React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h1 className="text-9xl font-extrabold text-primary tracking-widest">404</h1>
            <div className="bg-destructive px-2 text-sm rounded rotate-12 absolute">
                Page Not Found
            </div>
            <p className="mt-4 text-lg text-muted-foreground">
                Sorry, we couldn't find the page you're looking for.
            </p>
            <Link to="/app/dashboard" className="mt-6">
                <Button>
                    Go to Dashboard
                </Button>
            </Link>
        </div>
    );
};

export default NotFoundPage;