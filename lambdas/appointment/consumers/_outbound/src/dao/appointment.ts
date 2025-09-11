// lambdas/auth/src/dao/auth.ts
import { injectable } from "inversify";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { IAppointmentDAO, IAppointment } from "../utils/interfaces";
import { ddbDoc } from "core";

@injectable()
export class AppointmentDAO implements IAppointmentDAO {
  private ddb = ddbDoc;
  private table = process.env.TABLE_NAME!;

  async create(payload: IAppointment): Promise<void> {
    await this.ddb.send(
      new PutCommand({
        TableName: this.table,
        Item: payload,
      })
    );
  }
}
