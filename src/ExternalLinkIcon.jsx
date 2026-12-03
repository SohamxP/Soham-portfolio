import { useState } from 'react';

// Exact requested SVG Repo asset (CC0): https://www.svgrepo.com/svg/510970/external-link
export default function ExternalLinkIcon({ size = 16, className = '', ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`external-link-fallback ${className}`} aria-hidden="true" {...props}><path d="M13 5h6v6m0-6-9 9M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>;
  return <img src="https://www.svgrepo.com/show/510970/external-link.svg" width={size} height={size} className={`external-link-icon ${className}`} alt="" aria-hidden="true" onError={() => setFailed(true)} {...props}/>;
}
