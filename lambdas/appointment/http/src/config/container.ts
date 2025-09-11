import { IUseCase } from "core";
import { Container } from "inversify";
import { IAppointmentDAO } from "../utils/interfaces";
import { Types } from "./types";
import { AppointmentDAO } from "../dao/appointment";
import { AppointmentCreateUseCase } from "../app/create/usecase";
import { AppointmentListUseCase } from "../app/list/usecase";

const container = new Container();
container.bind<IAppointmentDAO>(Types.AppointmentDAO).to(AppointmentDAO);
container
  .bind<IUseCase<any, any>>(Types.AppointmentCreateUseCase)
  .to(AppointmentCreateUseCase);
container
  .bind<IUseCase<any, any>>(Types.AppointmentListUseCase)
  .to(AppointmentListUseCase);

export { container as Container };
