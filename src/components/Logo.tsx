export const Logo = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 shadow-inner shadow-black/40">
      <div className="absolute inset-2 rounded-lg bg-gradient-to-br from-white/90 to-white/30" />
      <span className="relative font-display text-lg text-zinc-950">B</span>
    </div>
    <div>
      <span className="block font-display text-xl tracking-wide text-white">Brighttale</span>
      <span className="block text-xs uppercase tracking-[0.35em] text-white/40">Digital Library</span>
    </div>
  </div>
)

