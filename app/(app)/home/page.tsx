import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkeletonList } from "@/components/state/SkeletonList";

export default function AppHomePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Global Workbench"
        subtitle="Home"
        actions={
          <>
            <Button variant="ghost">Import</Button>
            <Button>New Library</Button>
          </>
        }
      />
      <section className="rounded-2xl border border-border/70 bg-card/70 px-6 py-6">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Quick actions</span>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">
            home
          </span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border/60 bg-background/60 px-4 py-3 text-sm">
            - 最近打开的 Doc
          </div>
          <div className="rounded-xl border border-border/60 bg-background/60 px-4 py-3 text-sm">
            - 收藏
          </div>
          <div className="rounded-xl border border-border/60 bg-background/60 px-4 py-3 text-sm">
            - 推荐模板
          </div>
        </div>
        <div className="mt-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Loading preview
          </p>
          <SkeletonList rows={4} />
        </div>
      </section>
    </div>
  );
}
