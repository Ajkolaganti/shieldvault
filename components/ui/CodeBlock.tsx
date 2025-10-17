import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface CodeBlockProps {
  children: string;
  className?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ children, className = '' }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(children).then(() => {
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }, () => {
      toast.error('Failed to copy!');
    });
  };

  return (
    <div className={`relative group bg-secondary/50 p-4 rounded-lg my-4 ${className}`}>
        <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1.5 bg-background/50 rounded-md text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity focus-ring"
            aria-label="Copy code"
        >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        </button>
      <pre className="overflow-x-auto text-sm">
        <code>{children}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;