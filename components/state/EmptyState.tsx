import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FolderPlus } from "lucide-react";
import { StateLayout } from "@/components/state/StateLayout";

export function EmptyState() {
  return (
    <StateLayout
      icon={FolderPlus}
      title="还没有内容"
      description="创建你的第一个知识库、Folder 或 Doc，帮助简历内容更具产品感。"
      actions={
        <>
          <Button asChild>
            <Link href="/auth/login">新建知识库</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/templates">导入模板</Link>
          </Button>
        </>
      }
    />
  );
}
