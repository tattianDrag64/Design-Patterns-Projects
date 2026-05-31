import { IceCream } from "../interfaces/IceCream";

export class ChocolateIceCream implements IceCream {
  getDescription(): string {
    return "Шоколадов сладолед";
  }

  getPrice(): number {
    return 2.8; 
  }
}
