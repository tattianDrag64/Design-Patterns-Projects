import { ITask } from "../interfaces/ITask";
import { StudentType } from "../types";
import { FunTask, IncomprehensibleTask, EasyTask } from "./index";

export class TaskFactory {
  static create(studentType: StudentType): ITask {
    switch (studentType) {
      case "prodigy":
        return new FunTask();

      case "fitness-maniac":
        return new IncomprehensibleTask();

      case "lucky-one":
        return new EasyTask();

      default:
        const _exhaustive: never = studentType;
        throw new Error(`Непознат тип студент: ${_exhaustive}`);
    }
  }
}
