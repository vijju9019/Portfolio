// Subtle architectural grid background adhering to Swiss International Typographic Style
export default function BackgroundCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-25"
      style={{
        backgroundImage: `
          linear-gradient(to right, currentColor 1px, transparent 1px),
          linear-gradient(to bottom, currentColor 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        color: 'var(--border-subtle)',
      }}
    />
  );
}
