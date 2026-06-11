import { AbstractHandler } from "../AbstractHandler";

export class IpValidator extends AbstractHandler {
  protected process(record: any): any {
    const ipv4Regex = /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)\.?\b){4}$/;
    if (!record.ip || !ipv4Regex.test(record.ip)) {
      throw new Error("Invalid IP address format (IPv4 expected)");
    }
    return record;
  }
}