import * as fs from "fs/promises";
import * as path from "path";

export class ErrorLogWriter {
  private records: any[] = [];

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    await fs.mkdir("output", { recursive: true });
    const jsonlContent = this.records.map(r => JSON.stringify(r)).join("\n") + (this.records.length ? "\n" : "");
    await fs.writeFile(path.join("output", "errors.jsonl"), jsonlContent, "utf-8");
  }
}