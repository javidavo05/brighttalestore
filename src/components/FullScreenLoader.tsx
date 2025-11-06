export const FullScreenLoader = ({ message = 'Cargando experiencia Brighttale…' }: { message?: string }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950 text-white">
    <div className="relative h-16 w-16">
      <span className="absolute inset-0 animate-spin rounded-full border-4 border-white/10 border-t-white/80" />
      <span className="absolute inset-3 rounded-full bg-gradient-to-br from-white/30 to-white/0 blur" />
    </div>
    <p className="text-sm uppercase tracking-[0.35em] text-white/40">{message}</p>
  </div>
)

