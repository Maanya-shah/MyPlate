import { IssueLog } from "@/components/issues/IssueLog";
import { TaskBoard } from "@/components/issues/TaskBoard";

export function IssuesTasksTab() {
  return (
    <div className="space-y-6">
      <IssueLog />
      <TaskBoard />
    </div>
  );
}
