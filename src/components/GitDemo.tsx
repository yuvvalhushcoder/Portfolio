import { useState } from 'react';

export function GitDemo() {
  const [merged, setMerged] = useState(false);
  return (
    <div className="demo-panel">
      <div className="panel-bar">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>GitQuest / interactive preview</span>
      </div>
      <div className="demo-body">
        <div className="demo-topline"><span>COMMIT GRAPH</span><span className="demo-state">{merged ? 'Merged' : 'Ready to merge'}</span></div>
        <svg className="graph" viewBox="0 0 400 175" role="img" aria-label={merged ? 'Feature branch merged into main' : 'Main and feature branches before merging'}>
          <g fill="none" strokeWidth="3.5" strokeLinecap="round">
            <path d="M28 126H272" stroke="#91a9fa" />
            <path d="M100 126C140 126 126 48 175 48H235" stroke="#83e3d0" />
            {merged && <><path d="M272 126h92" stroke="#91a9fa" /><path d="M235 48c63 0 60 78 129 78" stroke="#83e3d0" /></>}
          </g>
          <g stroke="#172944" strokeWidth="4" fill="#91a9fa">
            <circle cx="28" cy="126" r="9" /><circle cx="100" cy="126" r="9" /><circle cx="185" cy="126" r="9" /><circle cx="272" cy="126" r="9" />
            <g fill="#83e3d0"><circle cx="175" cy="48" r="9" /><circle cx="235" cy="48" r="9" />{merged && <circle cx="364" cy="126" r="9" />}</g>
          </g>
          <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#d4dff2">
            <text x="20" y="155">main</text><text x="157" y="26" fill="#83e3d0">feature</text>
            <text x={merged ? 337 : 255} y="155">{merged ? 'merge' : 'HEAD'}</text>
          </g>
        </svg>
        <p className="demo-status" aria-live="polite">{merged ? 'The merge commit connects both branches.' : 'Try merging the feature branch into main.'}</p>
        <button type="button" className="terminal-button" onClick={() => setMerged(!merged)}><span aria-hidden="true">$</span> {merged ? 'Reset demo' : 'git merge feature'}</button>
      </div>
    </div>
  );
}
