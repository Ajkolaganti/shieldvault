import * as React from 'react';

interface TabsProps {
    tabs: { label: string; content: React.ReactNode }[];
    defaultIndex?: number;
}

const Tabs: React.FC<TabsProps> = ({ tabs, defaultIndex = 0 }) => {
    const [activeIndex, setActiveIndex] = React.useState(defaultIndex);

    return (
        <div>
            <div className="border-b border-border">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.label}
                            onClick={() => setActiveIndex(index)}
                            aria-selected={index === activeIndex}
                            role="tab"
                            className={`${
                                index === activeIndex
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm focus-ring rounded-t-md transition-colors`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>
            <div role="tabpanel" className="mt-6 focus-ring rounded-md">
                {tabs[activeIndex].content}
            </div>
        </div>
    );
};

export default Tabs;