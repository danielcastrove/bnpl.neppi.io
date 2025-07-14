import { CreditLevel } from "@prisma/client";

export function assignCreditLevel(creditLimit: number): CreditLevel {
  if (creditLimit <= 300) {
    return CreditLevel.BRONZE;
  } else if (creditLimit <= 750) {
    return CreditLevel.SILVER;
  } else if (creditLimit <= 1500) {
    return CreditLevel.GOLD;
  } else {
    return CreditLevel.PLATINUM;
  }
}
