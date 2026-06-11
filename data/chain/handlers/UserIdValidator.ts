import { AbstractHandler } from "../AbstractHandler";

export class UserIdValidator extends AbstractHandler {
  protected process(record: any): any {
    if (!record.userId || typeof record.userId !== "string" || record.userId.trim() === "") {
      throw new Error("Missing or invalid 'userId'");
    }
    return record;
  }
}