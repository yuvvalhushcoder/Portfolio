import type { ProjectKind } from '../data/projects';

export function ProjectVisual({ kind }: { kind: ProjectKind }) {
  return (
    <div className={'project-visual visual-' + kind} aria-hidden="true">
      <div className="schematic">
        <div className="schematic-head"><span className="mini-dots">● ● ●</span><span>{kind === 'grind' ? 'Practice overview' : kind === 'git' ? 'Branch explorer' : kind === 'repo' ? 'Repository tree' : kind === 'ghost' ? 'Career paths' : 'Project briefs'}</span></div>
        {kind === 'grind' && <div className="heatmap">{Array.from({ length: 70 }, (_, i) => <i key={i} className={'heat-' + ((i * 7 + Math.floor(i / 5)) % 4)} />)}</div>}
        {kind === 'git' && <svg viewBox="0 0 240 100" className="mini-graph"><g fill="none" strokeWidth="3"><path d="M12 75h214" stroke="#91a9fa" /><path d="M48 75C80 75 65 22 110 22h42c36 0 32 53 74 53" stroke="#83e3d0" /></g>{[12,48,108,168,226].map(x => <circle key={x} cx={x} cy="75" r="5" fill="#91a9fa" />)}<circle cx="110" cy="22" r="5" fill="#83e3d0" /><circle cx="152" cy="22" r="5" fill="#83e3d0" /></svg>}
        {kind === 'repo' && <div className="tree-lines"><i /><i /><i /><i /></div>}
        {kind === 'ghost' && (
          <svg viewBox="0 0 260 100" className="mini-graph">
            <g fill="none" strokeWidth="2.5">
              <path d="M18 50H46Q60 50 68 35T91 20H238" stroke="#83e3d0" />
              <path d="M18 50H46Q60 50 68 65T91 80H238" stroke="#bdadff" />
            </g>
            <circle cx="18" cy="50" r="6" fill="white" />
            {[105, 170, 238].map(x => <g key={x}>
              <circle cx={x} cy="20" r="5" fill="#83e3d0" />
              <circle cx={x} cy="80" r="5" fill="#bdadff" />
            </g>)}
            <g fill="#edf2ff" fontSize="11">
              <text x="100" y="38">Software engineering</text>
              <text x="100" y="68">AI engineering</text>
            </g>
          </svg>
        )}
        {kind === 'intern' && <div className="brief-lines"><i /><i /><i /></div>}
      </div>
      <span className="visual-caption">Interface schematic</span>
    </div>
  );
}
