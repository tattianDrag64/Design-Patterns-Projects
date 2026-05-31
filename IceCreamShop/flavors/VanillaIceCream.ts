import { IceCream } from "../interfaces/IceCream";

export class VanillaIceCream implements IceCream {
  getDescription(): string {
    return "Ванилов сладолед";
  }

  getPrice(): number {
    return 2.50; 
  }
}
