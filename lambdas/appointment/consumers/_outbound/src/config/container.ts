import { IUseCase } from "core";
import { Container } from "inversify";
import { IAppointmentDAO } from "../utils/interfaces";
import { Types } from "./types";
import { AppointmentDAO } from "../dao/appointment";
import { AppointmentOutboundUseCase } from "../app/usecase";

const container = new Container();
container.bind<IAppointmentDAO>(Types.AppointmentDAO).to(AppointmentDAO);
container
  .bind<IUseCase<any, any>>(Types.AppointmentOutboundUseCase)
  .to(AppointmentOutboundUseCase);

export { container as Container };
