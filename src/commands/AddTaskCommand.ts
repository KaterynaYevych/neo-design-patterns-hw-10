import { AbstractCommand } from "./AbstractCommand";
import { Task } from "../models/Task";
import { TaskList } from "../models/TaskList";

export class AddTaskCommand extends AbstractCommand {
  constructor(private taskList: TaskList, private task: Task) {
    super();
  }

  execute(): void {
    this.taskList.addTask(this.task);
  }

  undo(): void {
    this.taskList.removeTask(this.task.id);
  }
}
