import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkeletonList } from "@/components/state/SkeletonList";

export default function PersonalHomePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="个人知识库"
        subtitle="Personal"
        actions={
          <>
            <Button variant="ghost">最近</Button>
            <Button>新建 Doc</Button>
          </>
        }
      />
      <section className="rounded-2xl border border-border/70 bg-card/60 px-6 py-6">
        <h2 className="text-sm font-semibold text-foreground">导引</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          创建知识库后将自动生成树菜单、Doc 编辑页、历史与回收站。当前仅保留 Home 结构。
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Button size="sm">新建 Library</Button>
          <Button size="sm" variant="outline">
            导入
          </Button>
        </div>
        <div className="mt-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Pending modules
          </p>
          <SkeletonList rows={3} />
        </div>
      </section>
    </div>
  );
}
