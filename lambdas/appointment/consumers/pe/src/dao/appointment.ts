// lambdas/auth/src/dao/auth.ts
import { injectable } from "inversify";
import { IAppointmentDAO, IAppointment } from "../utils/interfaces";
import { SequelizeService } from "../utils/sequelize";
const {
  EventBridgeClient,
  PutEventsCommand,
} = require("@aws-sdk/client-eventbridge");

@injectable()
export class AppointmentDAO implements IAppointmentDAO {
  private _sequelizeService = new SequelizeService();
  private client = new EventBridgeClient();

  async create(payload: IAppointment): Promise<void> {
    const sql =
      "INSERT INTO appointment_pe (insuredId, scheduleId) VALUES (:insuredId, :scheduleId)";

    await this._sequelizeService.getInstance().query(sql, {
      replacements: {
        insuredId: payload.insuredId,
        scheduleId: payload.scheduleId,
      },
      type: this._sequelizeService.queryTypes.INSERT,
    });
  }

  async sendEvent(
    EventBusName: string,
    Source: string,
    DetailType: string,
    event: any
  ): Promise<any[]> {
    const events = [
      {
        EventBusName,
        Source,
        DetailType,
        Detail: JSON.stringify(event),
      },
    ];

    const groups = [...Array(Math.ceil(events.length / 10)).keys()];
    const resultGroups = await Promise.all(
      groups.map(async (groupIndex) => {
        const e = events.slice(groupIndex * 10, (groupIndex + 1) * 10);
        const command = new PutEventsCommand({ Entries: e });
        return await this.client.send(command);
      })
    );
    return resultGroups;
  }
}
