import * as React from 'react';
import Card from '../components/ui/Card';

const DOCS_CONTENT: Record<string, { title: string; content: React.ReactNode }> = {
    quickstart: {
        title: 'Quickstart Guide',
        content: (
            <div className="space-y-4">
                <p>Welcome to ShieldVault! This guide will walk you through the initial setup and basic features.</p>
                <h2 className="text-xl font-semibold">1. Configure Your First Integration</h2>
                <p>Navigate to the Marketplace to connect ShieldVault to your existing tools like Okta, AWS, or GitHub.</p>
                <h2 className="text-xl font-semibold">2. Create a Policy</h2>
                <p>Go to the Policies section to define who can access what. Start with a simple role for your development team.</p>
                <h2 className="text-xl font-semibold">3. Add a Credential</h2>
                <p>In the Password Management module, click "Add Credential" to securely store your first secret.</p>
            </div>
        )
    },
    api: {
        title: 'API Reference',
        content: <p>Our REST API documentation is coming soon. You'll be able to interact with all ShieldVault resources programmatically.</p>
    },
    terraform: {
        title: 'Terraform Provider',
        content: <p>Documentation for the ShieldVault Terraform provider will be available here, allowing you to manage your security posture as code.</p>
    }
};

const DocsPage: React.FC = () => {
    const [activeTopic, setActiveTopic] = React.useState('quickstart');
    
    const topics = [
        { id: 'quickstart', label: 'Quickstart' },
        { id: 'api', label: 'API Reference' },
        { id: 'terraform', label: 'Terraform' },
        { id: 'cli', label: 'CLI' },
        { id: 'webhooks', label: 'Webhooks' },
        { id: 'security', label: 'Security' },
    ];
    
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold">Documentation</h1>
                <p className="text-muted-foreground">Find guides, API references, and tutorials.</p>
            </header>
             <Card className="glass-pane">
                <div className="flex">
                    <aside className="w-1/4 p-6 border-r border-border">
                        <h3 className="font-semibold mb-4">Topics</h3>
                        <nav className="space-y-2">
                            {topics.map(topic => (
                                <button
                                    key={topic.id}
                                    onClick={() => setActiveTopic(topic.id)}
                                    className={`w-full text-left p-2 rounded-md text-sm transition-colors ${activeTopic === topic.id ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/50'}`}
                                >
                                    {topic.label}
                                </button>
                            ))}
                        </nav>
                    </aside>
                    <main className="w-3/4 p-8">
                        {DOCS_CONTENT[activeTopic] ? (
                            <article className="prose prose-invert max-w-none">
                                <h1 className="text-3xl font-bold mb-4">{DOCS_CONTENT[activeTopic].title}</h1>
                                {DOCS_CONTENT[activeTopic].content}
                            </article>
                        ) : (
                             <div className="text-center p-12">
                                <h3 className="text-lg font-semibold text-muted-foreground">Content Coming Soon</h3>
                                <p className="text-sm text-muted-foreground">Documentation for this topic is being written.</p>
                            </div>
                        )}
                    </main>
                </div>
            </Card>
        </div>
    );
};

export default DocsPage;