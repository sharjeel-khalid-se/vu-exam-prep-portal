'use client';

import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { Maximize2, X } from 'lucide-react';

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
  const [expanded, setExpanded] = useState<boolean>(false);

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
    <>
      <div className="relative my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs overflow-x-auto group">
        {svg && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-100/90 hover:bg-violet-100 text-slate-600 hover:text-violet-800 border border-slate-200 transition-colors opacity-80 group-hover:opacity-100 cursor-pointer"
            title="Expand diagram"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
        {svg ? (
          <div
            className="mermaid-svg flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="py-4 text-center text-xs text-slate-400">Rendering diagram...</div>
        )}
      </div>

      {expanded && svg && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setExpanded(false)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-4xl w-full max-h-[85vh] overflow-auto p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Visual Diagram Explorer
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className="mermaid-svg flex justify-center [&>svg]:w-full [&>svg]:max-w-3xl [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      )}
    </>
  );
}
