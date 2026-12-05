export function Notice({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <div className="arch thread mb-8 h-24 w-20 bg-velvet-800" aria-hidden />
      <h1 className="font-display text-3xl font-bold text-ivory-50">{title}</h1>
      <p className="mt-3 text-lg text-ivory-300">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
