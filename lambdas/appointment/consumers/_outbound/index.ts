import "reflect-metadata";
import { APIGatewayEvent, APIGatewayProxyResult } from "aws-lambda";
import { ContainerController, InputProcess } from "core";
import { Container, Types } from "./src/config";

export const handler = async (
  event: APIGatewayEvent
): Promise<APIGatewayProxyResult> => {
  const container = new ContainerController()
    .setInputMethod(InputProcess.RECORDS)
    .setRemoveResponse()
    .setContainerIoC(Container, Types.AppointmentOutboundUseCase);
  return await container.call(event);
};
