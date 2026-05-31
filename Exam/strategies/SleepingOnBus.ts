import { IArrivalStrategy } from "../interfaces/IArrivalStrategy";

export class SleepingOnBus implements IArrivalStrategy {
  arrive(studentName: string): string {
    return (
      `${studentName} спа в автобуса, събуди се на последната спирка ` +
      `и едва намери аудиторията - прическата му разказва историята!`
    );
  }
}
