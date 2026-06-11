import { AbstractHandler } from "../AbstractHandler";

export class AmountParser extends AbstractHandler {
  protected process(record: any): any {
    if (record.amount === undefined || record.amount === null) {
      throw new Error("Missing required field 'amount'");
    }
    const amount = typeof record.amount === "string" ? parseFloat(record.amount) : record.amount;
    if (isNaN(amount)) {
      throw new Error("Invalid amount (numerical value expected)");
    }
    return { ...record, amount };
  }
}