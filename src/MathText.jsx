import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const render = (latex, displayMode) =>
  katex.renderToString(latex || '', {
    displayMode,
    throwOnError: false,
    strict: 'ignore',
    trust: false
  });

export function MathBlock({ latex, className = '' }) {
  const html = useMemo(() => render(latex, true), [latex]);
  return <div className={`math-block ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MixText({ text, className = '' }) {
  const value = text == null ? '' : String(text);
  const parts = useMemo(() => value.split(/(\$[^$]+\$)/g), [value]);

  return (
    <span className={`mix-text ${className}`}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const latex = part.slice(1, -1);
          const html = render(latex, false);
          return (
            <span
              key={index}
              className="math-inline"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}
