import { IceCream } from "../interfaces/IceCream";
import { Flavor } from "../types";
import {
  VanillaIceCream,
  ChocolateIceCream,
  StrawberryIceCream,
} from ".";

export class IceCreamFactory {
  static create(flavor: Flavor): IceCream {
    switch (flavor) {
      case "vanilla":
        return new VanillaIceCream();
      case "chocolate":
        return new ChocolateIceCream();
      case "strawberry":
        return new StrawberryIceCream();
      default:
        throw new Error(`Непознат вкус: ${flavor}`);
    }
  }
}
