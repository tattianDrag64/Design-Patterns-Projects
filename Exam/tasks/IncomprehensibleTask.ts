import { ITask } from "../interfaces/ITask";

export class IncomprehensibleTask implements ITask {
  getDescription(): string {
    return "Докажи P≠NP и скицирай оптималния тренировъчен алгоритъм";
  }

  getDifficulty(): string {
    return "Непонятна";
  }
}
