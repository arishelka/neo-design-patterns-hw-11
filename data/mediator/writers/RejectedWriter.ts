import * as fs from "fs/promises";
import * as path from "path";

export class RejectedWriter {
  private records: any[] = [];

  write(original: any, error: string) {
    this.records.push({ record: original, error });
  }

  async finalize() {
    await fs.mkdir("output", { recursive: true });
    const jsonlContent = this.records.map(r => JSON.stringify(r)).join("\n") + (this.records.length ? "\n" : "");
    await fs.writeFile(path.join("output", "rejected.jsonl"), jsonlContent, "utf-8");
  }
}