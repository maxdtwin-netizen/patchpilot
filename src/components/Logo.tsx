export default function Logo({ size = 32 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="PatchPilot logo"><rect width="32" height="32" rx="9" fill="#8064ec"/><path d="M10 26V7h8a6.5 6.5 0 0 1 0 13h-3" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round"/><rect x="19" y="23" width="6" height="4" rx="1.5" fill="#c9bcff"/></svg>;
}
