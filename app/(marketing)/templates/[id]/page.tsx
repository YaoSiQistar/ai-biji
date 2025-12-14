interface TemplateParams {
  params: Promise<{
    id: string;
  }>;
}

export default async function TemplateDetailPage({ params }: TemplateParams) {
  const { id } = await params;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-4xl flex-col gap-6 px-6 py-10">
      <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Template preview
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          {id.replace(/-/g, " ")}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          该模板示范了 Linear 式信息层级：目录页、Doc、空态，与分享/历史共存，便于快速导入。
        </p>
      </div>
      <div className="space-y-4 rounded-2xl border border-border/70 bg-background/60 p-6">
        <h2 className="text-sm font-semibold text-foreground">What&apos;s inside</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• 预设的 Library + Folder 树</li>
          <li>• 模拟的 Doc 内容，已自动保存</li>
          <li>• 分享链接与 Activity 片段</li>
        </ul>
      </div>
    </div>
  );
}
