import { IceCreamDecorator } from "./IceCreamDecorator";

export class ChocolateSticksDecorator extends IceCreamDecorator {
  getDescription(): string {
    return this.iceCream.getDescription() + " + Шоколадови пръчици";
  }

  getPrice(): number {
    return this.iceCream.getPrice() + 0.30;
  }
}
