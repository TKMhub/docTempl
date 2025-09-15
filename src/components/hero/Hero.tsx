export function Hero() {
  return (
    <section className="md:py-20">
      <div className="relative mx-4 md:mx-6 overflow-hidden rounded-2xl border border-[color:rgb(var(--color-border))] bg-bg/60 backdrop-blur-sm">
        {/* Animated aurora background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(120,120,120,0.25),transparent_60%)] blur-2xl" />
          <div className="aurora-mask absolute inset-0 opacity-70">
            <div className="aurora -left-10 top-10" />
            <div className="aurora left-1/3 -top-16 delay-150" />
            <div className="aurora right-10 top-16 delay-300" />
          </div>
        </div>

        <div className="relative mx-auto max-w-4xl px-6 md:px-8 text-center py-16 md:py-24">
          <h1 className="font-bold text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-text to-text/70 bg-clip-text text-transparent animate-[fadeUp_900ms_var(--ease-swift)_both]" style={{ animationDelay: '500ms' }}>
            Simpro
          </h1>
          <p className="mt-4 text-lg text-text-weak animate-[fadeUp_1000ms_var(--ease-swift)_both]" style={{ animationDelay: '800ms' }}>
            公式ドキュメント風 UI テンプレート<br/>docTempl
          </p>
          <div className="mt-8 flex justify-center gap-3 animate-[fadeUp_1100ms_var(--ease-swift)_both]" style={{ animationDelay: '1100ms' }}>
            <a href="/guidelines" className="rounded-md bg-text text-bg px-4 py-2 shadow-subtle hover:opacity-90">Guidelines へ</a>
            <a href="#about" className="rounded-md border border-[color:rgb(var(--color-border))] px-4 py-2 text-text hover:bg-bg-sub/60">概要</a>
          </div>
        </div>
      </div>
    </section>
  )
}
