import { ITask } from "../interfaces/ITask";

export class EasyTask implements ITask {
  getDescription(): string {
    return "Напиши 'Hello, World!' на любим програмен език";
  }

  getDifficulty(): string {
    return "Лесна";
  }
}
