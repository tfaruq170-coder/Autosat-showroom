export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <section className="container-x flex min-h-[70svh] flex-col justify-center pt-32">
      <p className="eyebrow mb-6">Coming next</p>
      <h1 className="display text-6xl md:text-8xl">{title}</h1>
      <p className="mt-8 max-w-md text-white/50">{note}</p>
    </section>
  )
}
