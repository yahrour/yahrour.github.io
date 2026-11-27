import { Copy, CopyCheck } from "lucide-react";
import { useState } from "react";

export function CopyToClipboard({ content }: { content: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      console.error("Failed to copy to clipboard");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopyToClipboard}
      aria-label={isCopied ? "Copied to clipboard" : "Copy to clipboard"}
      className="inline-flex cursor-pointer items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      {isCopied ? (
        <CopyCheck size={15} className="fadeIn" />
      ) : (
        <Copy size={15} />
      )}
    </button>
  );
}
