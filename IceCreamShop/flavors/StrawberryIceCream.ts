import { IceCream } from "../interfaces/IceCream";

export class StrawberryIceCream implements IceCream {
  getDescription(): string {
    return "Ягодов сладолед";
  }

  getPrice(): number {
    return 2.60;
  }
}
