import { IUseCase } from "core";
import { Container } from "inversify";
import { IAppointmentDAO } from "../utils/interfaces";
import { Types } from "./types";
import { AppointmentDAO } from "../dao/appointment";
import { AppointmentConsumerPEUseCase } from "../app/usecase";

const container = new Container();
container.bind<IAppointmentDAO>(Types.AppointmentDAO).to(AppointmentDAO);
container
  .bind<IUseCase<any, any>>(Types.AppointmentConsumerPE)
  .to(AppointmentConsumerPEUseCase);

export { container as Container };
