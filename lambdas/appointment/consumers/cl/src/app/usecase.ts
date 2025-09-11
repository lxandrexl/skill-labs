import { IUseCase, Request } from "core";
import { inject, injectable } from "inversify";
import { IAppointmentDAO } from "../utils/interfaces";
import { Types } from "../config";

@injectable()
export class AppointmentConsumerCLUseCase implements IUseCase<any, any> {
  constructor(
    @inject(Types.AppointmentDAO) private _appointmentDAO: IAppointmentDAO
  ) {}

  async execute(req: Request<any>) {
    const { input } = req;
    await Promise.all(
      input.map(async (record: any) => {
        const { Message } = JSON.parse(record.body);
        const messageParsed = JSON.parse(Message);

        await this._appointmentDAO.create(messageParsed);
        await this._appointmentDAO.sendEvent(
          "default",
          "cl.appointment.internal",
          "Outbound",
          messageParsed
        );
      })
    );
  }
}
