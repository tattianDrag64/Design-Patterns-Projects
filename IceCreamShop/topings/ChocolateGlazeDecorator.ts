import { IceCreamDecorator } from "./IceCreamDecorator";

export class ChocolateGlazeDecorator extends IceCreamDecorator {
  getDescription(): string {
    return this.iceCream.getDescription() + " + Шоколадова глазура";
  }

  getPrice(): number {
    return this.iceCream.getPrice() + 0.50; 
  }
}
