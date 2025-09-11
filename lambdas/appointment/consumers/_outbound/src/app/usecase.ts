import { IUseCase, Request } from "core";
import { inject, injectable } from "inversify";
import { IAppointmentDAO } from "../utils/interfaces";
import { Types } from "../config";

@injectable()
export class AppointmentOutboundUseCase implements IUseCase<any, any> {
  constructor(
    @inject(Types.AppointmentDAO) private _appointmentDAO: IAppointmentDAO
  ) {}

  async execute(req: Request<any>) {
    const { input } = req;
    await Promise.all(
      input.map(async (record: any) => {
        const { detail: payload } = JSON.parse(record.body);
        await this._appointmentDAO.create({ ...payload, status: "completed" });
      })
    );
  }
}
