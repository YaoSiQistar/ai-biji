import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { StateLayout } from "@/components/state/StateLayout";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message = "出了点问题", onRetry }: ErrorStateProps) {
  return (
    <StateLayout
      icon={AlertTriangle}
      title="请求失败"
      description={`${message}，请稍后重试。`}
      actions={
        onRetry ? (
          <Button onClick={onRetry}>重试</Button>
        ) : (
          <Button variant="outline">刷新页面</Button>
        )
      }
    />
  );
}
