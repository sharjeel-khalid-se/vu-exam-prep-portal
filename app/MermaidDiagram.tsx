'use client';

import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

let mermaidInitialized = false;

function ensureMermaidInit() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    securityLevel: 'loose',
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif',
    themeVariables: {
      primaryColor: '#ede9fe',
      primaryTextColor: '#1e1b4b',
      primaryBorderColor: '#7c3aed',
      lineColor: '#475569',
      secondaryColor: '#eff6ff',
      tertiaryColor: '#f8fafc',
      actorBkg: '#ede9fe',
      actorBorder: '#6d28d9',
      actorTextColor: '#1e1b4b',
      signalColor: '#334155',
      signalTextColor: '#0f172a',
      labelBoxBkgColor: '#f8fafc',
      labelBoxBorderColor: '#cbd5e1',
    },
    flowchart: { htmlLabels: true, curve: 'basis' },
    sequence: { useMaxWidth: true, actorMargin: 40, messageMargin: 32 },
  });
  mermaidInitialized = true;
}

export default function MermaidDiagram({ chart }: { chart: string }) {
  const reactId = useId();
  const safeId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    async function renderChart() {
      try {
        ensureMermaidInit();
        const { svg: rendered } = await mermaid.render(safeId, chart.trim());
        if (!cancelled) {
          setSvg(rendered);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      }
    }
    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, safeId]);

  if (error) {
    return (
      <pre className="my-2 p-3 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 overflow-x-auto">
        {chart}
      </pre>
    );
  }

  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs overflow-x-auto">
      {svg ? (
        <div
          className="mermaid-svg flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="py-4 text-center text-xs text-slate-400">Rendering diagram...</div>
      )}
    </div>
  );
}
