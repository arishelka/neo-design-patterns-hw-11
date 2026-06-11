import * as fs from "fs/promises";
import * as path from "path";

export class TransactionWriter {
  private records: any[] = [];

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    await fs.mkdir("output", { recursive: true });
    let csvContent = "timestamp,amount,currency\n";
    for (const record of this.records) {
      csvContent += `${record.timestamp},${record.amount},${record.currency}\n`;
    }
    await fs.writeFile(path.join("output", "transactions.csv"), csvContent, "utf-8");
  }
}