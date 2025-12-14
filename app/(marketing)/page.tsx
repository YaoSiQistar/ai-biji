import Link from "next/link";
import { BookOpen, Rocket, BarChart2 } from "lucide-react";

const stats = [
  { label: "Knowledge hubs", value: "120+" },
  { label: "Teams on board", value: "32" },
  { label: "Daily edits", value: "4.8k" },
];

const features = [
  {
    title: "Structure that scales",
    description:
      "每个 library 都是一棵可嵌套的树，Folder 与 Doc 可灵活组织、自动展开祖先链。",
    icon: BookOpen,
  },
  {
    title: "Linear-grade velocity",
    description:
      "一致的轻量调色板与微交互，点击/输出都保持 40–44px 行高，不卡顿。",
    icon: Rocket,
  },
  {
    title: "实名协作准备",
    description:
      "预留分享、历史、权限等核心模块，帮助后续打造团队协作体验。",
    icon: BarChart2,
  },
];

export default function LandingPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl flex-col gap-8 px-6 py-10">
      <section className="grid gap-10 rounded-2xl border border-border/80 bg-card/80 px-6 py-10 shadow-sm">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Demo · Linear-style 知识库
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground xl:text-4xl">
            把简历式知识库打造成可以真正留存的产品。
          </h1>
          <p className="text-sm leading-7 text-muted-foreground">
            从 Landing 到 Editor，每个页面都保持一致的 Linear 语气：克制的灰、微交互、不贴边的按钮。
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/auth/login"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            立即体验
          </Link>
          <Link
            href="/templates"
            className="inline-flex items-center justify-center rounded-full border border-border/80 px-5 py-2 text-sm font-semibold text-foreground transition hover:border-foreground"
          >
            浏览模板
          </Link>
        </div>
      </section>

      <section className="grid gap-6 rounded-2xl border border-border/80 bg-background/60 px-6 py-8 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 rounded-2xl border border-border/80 bg-card/70 px-6 py-8 md:grid-cols-3">
        {features.map((item) => (
          <div
            key={item.title}
            className="space-y-3 rounded-xl border border-border/40 bg-background/60 p-5 transition hover:border-foreground/40"
          >
            <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-2 text-primary">
              <item.icon className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
