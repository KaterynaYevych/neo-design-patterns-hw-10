import { AbstractCommand } from "./AbstractCommand";
import { Task } from "../models/Task";
import { TaskList } from "../models/TaskList";

export class UpdateTaskCommand extends AbstractCommand {
  private oldTask: Task | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {
    const currentTask = this.taskList.getTask(this.taskId);

    if (currentTask) {
      this.oldTask = { ...currentTask };
      this.taskList.updateTask(this.taskId, this.updates);
    }
  }

  undo(): void {
    if (this.oldTask) {
      this.taskList.updateTask(this.taskId, this.oldTask);
    }
  }
}
