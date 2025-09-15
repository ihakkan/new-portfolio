export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
      <div
        className="absolute inset-0 bg-transparent"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--background)), transparent 1px), linear-gradient(to right, hsl(var(--background)), transparent 1px)',
          backgroundSize: '2rem 2rem',
        }}
      />
      <div
        className="absolute inset-0 bg-transparent animate-grid-pan"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1), transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />
    </div>
  );
}
