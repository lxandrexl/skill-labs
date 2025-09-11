import { IUseCase } from "core";
import { ReasonPhrases } from "http-status-codes";
import { inject, injectable } from "inversify";
import { IAppointmentDAO } from "../../utils/interfaces";
import { Types } from "../../config";

@injectable()
export class AppointmentListUseCase implements IUseCase<any, any> {
  constructor(
    @inject(Types.AppointmentDAO) private _appointmentDAO: IAppointmentDAO
  ) {}

  async execute() {
    const result = await this._appointmentDAO.list();
    return { status: ReasonPhrases.OK.toLowerCase(), details: result };
  }
}
