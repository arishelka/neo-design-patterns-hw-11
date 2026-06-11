import * as fs from "fs/promises";
import * as path from "path";

export class AccessLogWriter {
  private records: any[] = [];

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    await fs.mkdir("output", { recursive: true });
    await fs.writeFile(
      path.join("output", "access_logs.json"),
      JSON.stringify(this.records, null, 2),
      "utf-8"
    );
  }
}