import type { SVGProps } from 'react';

type IconName = 'arrow' | 'down' | 'github' | 'linkedin' | 'code' | 'menu' | 'close';
const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M7 17 17 7M8 7h9v9" /></>,
  down: <><path d="M12 4v15m-6-6 6 6 6-6" /></>,
  github: <><path d="M9 19c-4 1-4-2-6-3m12 5v-4c0-1-.3-2-1-2.5 3-.3 6-1.5 6-6A5 5 0 0 0 19 5c.1-1-.1-2-.5-3-2 0-3.5 1.5-4 2a14 14 0 0 0-5 0c-1-1-2.5-2-4-2-.5 1-.7 2-.5 3a5 5 0 0 0-1 3.5c0 4.5 3 5.7 6 6-.7.6-1 1.5-1 2.5v4" /></>,
  linkedin: <><path d="M5 9v11M5 4v.1M10 20V9m0 5c0-6 9-7 9-1v7" /><circle cx="5" cy="4" r="1" /></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" /></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18" /></>,
  close: <><path d="m5 5 14 14M19 5 5 19" /></>,
};

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
