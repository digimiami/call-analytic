"use client";

import { useState } from "react";
import { Code, Copy, Check } from "lucide-react";

export default function DynamicNumberInsertion() {
  const [copied, setCopied] = useState(false);
  const scriptCode = `<script>
  (function() {
    var script = document.createElement('script');
    script.src = 'https://your-domain.com/dni.js';
    script.async = true;
    document.head.appendChild(script);
  })();
</script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(scriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Dynamic Number Insertion (DNI)</h3>
      <p className="text-sm text-gray-600 mb-6">
        Add this script to your website to automatically show different phone numbers to different visitors based on their traffic source.
      </p>

      <div className="relative">
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
          <code>{scriptCode}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Dynamic Number Insertion is available on Pro and Agency plans. Make sure to place this script in the &lt;head&gt; section of your website.
        </p>
      </div>
    </div>
  );
}

