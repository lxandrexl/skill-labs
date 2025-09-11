import { InvalidRequest, IUseCase, Request } from "core";
import { ReasonPhrases } from "http-status-codes";
import { inject, injectable } from "inversify";
import { IAppointmentDAO, IAppointment } from "../../utils/interfaces";
import { Types } from "../../config";

@injectable()
export class AppointmentCreateUseCase implements IUseCase<any, any> {
  constructor(
    @inject(Types.AppointmentDAO) private _appointmentDAO: IAppointmentDAO
  ) {}

  async execute(req: Request<IAppointment>) {
    const { input } = req;
    if (!input.insuredId || !input.scheduleId || !input.countryISO) {
      throw new InvalidRequest(new Error("Faltan parámetros obligatorios"));
    }
    if (input.countryISO !== "PE" && input.countryISO !== "CL") {
      throw new InvalidRequest(
        new Error("countryISO debe ser 'PE' (Perú) o 'AR' (Argentina)")
      );
    }
    await this._appointmentDAO.create({ ...input, status: "pending" });
    const filter = {
      countryISO: {
        DataType: "String",
        StringValue: input.countryISO,
      },
    };
    await this._appointmentDAO.publish(input, filter);

    return { status: ReasonPhrases.CREATED.toLowerCase(), details: input };
  }
}
