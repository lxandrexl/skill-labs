import "reflect-metadata";
import { APIGatewayEvent, APIGatewayProxyResult } from "aws-lambda";
import { ContainerController, ValidateMethod } from "core";
import { StatusCodes } from "http-status-codes";
import { Container, Types } from "../../config";

export const ListAppointments = async (
  event: APIGatewayEvent
): Promise<APIGatewayProxyResult> => {
  const container = new ContainerController()
    .setStatus(StatusCodes.OK)
    .setGuard([ValidateMethod(["GET"])])
    .setContainerIoC(Container, Types.AppointmentListUseCase);
  return await container.call(event);
};
