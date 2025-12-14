import Link from "next/link";

const templateList = [
  { id: "startup-handbook", title: "Startup Handbook", description: "清晰的公司知识库结构，合并目录与 Doc。", updated: "刚刚更新" },
  { id: "personal-journey", title: "Personal Journey", description: "适合履历与常见问题收集的 Doc 树。", updated: "2 天前" },
  { id: "design-system", title: "Design System", description: "Linear 风格的组件文档与版本追踪。", updated: "1 周前" },
];

export default function TemplatesPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Templates</p>
        <h1 className="text-3xl font-semibold text-foreground">快速开始你的知识库</h1>
        <p className="text-sm text-muted-foreground">每个模板都保留 Linear 风格的结构与空态，引导到 Editor。</p>
      </header>
      <div className="grid gap-4">
        {templateList.map((template) => (
          <Link
            key={template.id}
            href={`/templates/${template.id}`}
            className="flex flex-col gap-2 rounded-2xl border border-border/70 bg-card/70 px-5 py-4 transition hover:border-foreground/60"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">{template.title}</h2>
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">预览</span>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">{template.description}</p>
            <p className="text-xs text-muted-foreground">{template.updated}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
