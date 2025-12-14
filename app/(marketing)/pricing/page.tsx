import Link from "next/link";

const tiers = [
  {
    name: "Personal",
    price: "Free",
    description: "适合个人知识库 / 简历展示，包含基础 Tree + Editor。",
    features: ["无限 Document", "自动保存", "分享链接"],
  },
  {
    name: "Team",
    price: "$24 / 人 / 月",
    description: "团队协作入口，含 Activity、History、成员管理。",
    features: ["权限系统", "团队动态", "版本历史"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          定价
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">按需扩展的定价体系</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          MVP 阶段先保障个人体验：一键创建 library、文件树、自动保存；团队版本与权限可后置。
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm transition hover:border-foreground/40"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">{tier.name}</h2>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                推荐
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">{tier.price}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{tier.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/auth/login"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-border/80 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-foreground/70"
            >
              试用 {tier.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
