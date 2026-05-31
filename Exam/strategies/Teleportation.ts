import { IArrivalStrategy } from "../interfaces/IArrivalStrategy";

export class Teleportation implements IArrivalStrategy {
  arrive(studentName: string): string {
    return (
      `${studentName} се телепортира директно на стола - ` +
      `появява се от нищото, прясно изглеждащ и готов за работа!`
    );
  }
}
