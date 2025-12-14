import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { StateLayout } from "@/components/state/StateLayout";

export function NotFoundState() {
  return (
    <StateLayout
      icon={Search}
      title="未找到内容"
      description="当前路径对应的项目不存在，可能已被移除。"
      actions={
        <Button asChild>
          <Link href="/app">返回首页</Link>
        </Button>
      }
    />
  );
}
