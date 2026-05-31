import { IStudent } from "../interfaces/IStudent";
import { IArrivalStrategy } from "../interfaces/IArrivalStrategy";
import { StudentType } from "../types";

export abstract class Student implements IStudent {
  protected readonly name: string;
  protected readonly type: StudentType;
  private arrivalStrategy?: IArrivalStrategy;

  constructor(name: string, type: StudentType) {
    this.name = name;
    this.type = type;
  }

  getName(): string {
    return this.name;
  }

  getType(): StudentType {
    return this.type;
  }

  setArrivalStrategy(strategy: IArrivalStrategy): void {
    this.arrivalStrategy = strategy;
  }

  arrive(): string {
    if (!this.arrivalStrategy) {
      throw new Error(
        `На ${this.name} не е зададена стратегия за пристигане! ` +
          `Извикай setArrivalStrategy() преди arrive().`
      );
    }
    return this.arrivalStrategy.arrive(this.name);
  }

  abstract getDescription(): string;
  abstract getScore(): number;
}
