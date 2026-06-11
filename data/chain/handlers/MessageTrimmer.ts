import { AbstractHandler } from "../AbstractHandler";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: any): any {
    if (!record.message || typeof record.message !== "string") {
      throw new Error("Missing or invalid 'message'");
    }
    let trimmed = record.message.trim();
    if (trimmed.length > 255) {
      trimmed = trimmed.substring(0, 255);
    }
    return { ...record, message: trimmed };
  }
}