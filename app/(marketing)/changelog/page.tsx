const entries = [
  { title: "自动保存", date: "2025-12-08", desc: "Doc 编辑页已接入 Linear 风 Autocomplete + Saving 状态提示" },
  { title: "新的 AppLayout", date: "2025-12-02", desc: "AppHome 与 Sidebar 模式已对齐，便于后续接入 LibraryTree" },
  { title: "Supabase + Auth", date: "2025-11-30", desc: "SSR 登录、回调与 middleware 保护到位" },
];

export default function ChangelogPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Changelog</p>
        <h1 className="text-3xl font-semibold text-foreground">最新更新</h1>
      </header>
      <div className="space-y-4">
        {entries.map((entry) => (
          <article
            key={entry.title}
            className="rounded-2xl border border-border/70 bg-card/70 px-6 py-5 transition hover:border-foreground/50"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{entry.date}</span>
              <span className="uppercase tracking-[0.2em]">Release</span>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-foreground">{entry.title}</h2>
            <p className="text-sm leading-6 text-muted-foreground">{entry.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
