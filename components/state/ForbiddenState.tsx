import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import { StateLayout } from "@/components/state/StateLayout";

export function ForbiddenState() {
  return (
    <StateLayout
      icon={Lock}
      title="无权限访问"
      description="你当前的身份无法查看该资源，可能需要团队成员邀请。"
      actions={
        <Button asChild>
          <Link href="/app">返回工作台</Link>
        </Button>
      }
    />
  );
}
