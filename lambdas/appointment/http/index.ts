import "reflect-metadata";
import { bootstrapXRay } from "core/utils/xray-bootstrap";
import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { HttpMethods, FindRoute, type Route } from "core";
import * as API from "./src";

bootstrapXRay();

const routes: Route<APIGatewayProxyEvent, APIGatewayProxyResult>[] = [
  {
    path: "/appointment",
    method: HttpMethods.GET,
    action: API.ListAppointments,
  },
  {
    path: "/appointment",
    method: HttpMethods.POST,
    action: API.CreateAppointment,
  },
];

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const { path, httpMethod } = event;
  const route = FindRoute(routes, path, httpMethod, event.headers ?? {});

  if (!route) {
    return {
      statusCode: 404,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "Ruta no encontrada" }),
    };
  }

  return route.action(event);
};
