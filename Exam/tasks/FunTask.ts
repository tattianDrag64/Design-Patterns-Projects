import { ITask } from "../interfaces/ITask";

export class FunTask implements ITask {
  getDescription(): string {
    return "Разкажи вица за рекурсията (включи базов случай)";
  }

  getDifficulty(): string {
    return "Забавна";
  }
}
