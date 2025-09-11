// lambdas/auth/src/dao/auth.ts
import { injectable } from "inversify";
import { PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";
import { IAppointmentDAO, IAppointment } from "../utils/interfaces";
import { ddbDoc } from "core";

@injectable()
export class AppointmentDAO implements IAppointmentDAO {
  private ddb = ddbDoc;
  private table = process.env.TABLE_NAME!;
  private topic = process.env.APPOINTMENT_TOPIC_ARN!;
  private subject = process.env.SNS_SUBJECT!;

  async list(): Promise<any> {
    const r = await this.ddb.send(
      new ScanCommand({
        TableName: this.table,
        ConsistentRead: true,
      })
    );
    return r.Items ?? [];
  }

  async create(payload: IAppointment): Promise<void> {
    await this.ddb.send(
      new PutCommand({
        TableName: this.table,
        Item: payload,
      })
    );
  }

  async publish(message: IAppointment, messageAttributes = {}): Promise<any> {
    const client = new SNSClient();

    const command = new PublishCommand({
      TopicArn: this.topic,
      Subject: this.subject,
      Message: JSON.stringify(message),
      MessageAttributes: messageAttributes,
    });
    return await client.send(command);
  }
}
