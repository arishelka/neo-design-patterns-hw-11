import * as fs from "fs/promises";
import * as path from "path";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { DataRecord } from "./models/DataRecord";

const handlerMap: Record<string, () => any> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main() {
  try {
    const mediator = new ProcessingMediator();
    
    const filePath = path.join("data", "records.json");
    const rawData = await fs.readFile(filePath, "utf-8");
    const records: DataRecord[] = JSON.parse(rawData);

    // Ініціалізуємо ланцюги для кожного типу
    const chains: Record<string, any> = {
      access_log: handlerMap.access_log(),
      transaction: handlerMap.transaction(),
      system_error: handlerMap.system_error(),
    };

    for (const record of records) {
      if (!record || !record.type) {
        mediator.onRejected(record, "Missing or invalid record type");
        continue;
      }

      const chain = chains[record.type];
      if (!chain) {
        mediator.onRejected(record, `Unknown record type: ${record.type}`);
        continue;
      }

      try {
        // Копіюємо об'єкт для уникання побічних ефектів мутації
        const processedRecord = chain.handle({ ...record });
        mediator.onSuccess(processedRecord);
      } catch (error: any) {
        mediator.onRejected(record, error.message || "Validation failed");
      }
    }

    // Тригеримо створення звітів у папці output/
    await mediator.finalize();

  } catch (error) {
    console.error("[ERROR] Критична помилка у головному потоці виконання:", error);
  }
}

main();