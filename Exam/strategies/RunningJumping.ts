import { IArrivalStrategy } from "../interfaces/IArrivalStrategy";

export class RunningJumping implements IArrivalStrategy {
  arrive(studentName: string): string {
    return (
      `${studentName} тича и подскача по коридора - ` +
      `задъхан, изпотен, но точно навреме!`
    );
  }
}
