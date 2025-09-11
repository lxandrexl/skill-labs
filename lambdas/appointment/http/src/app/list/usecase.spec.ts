// tests/appointment/http/AppointmentsList.spec.ts
import { makeApiEvent } from "../../../../../../tests/factories/api-event";
import { ListAppointments } from "./handler";

jest.mock("core/xray-bootstrap", () => ({}), { virtual: true });

const list = jest.fn();
const create = jest.fn();
const publish = jest.fn();

jest.mock("../../dao/appointment.ts", () => ({
  AppointmentDAO: jest
    .fn()
    .mockImplementation(() => ({ create, list, publish })),
}));

describe("AppointmentsList (GET /appointments)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("200 ok: retorna todos los registros", async () => {
    list.mockResolvedValueOnce([
      {
        insuredId: "01234",
        scheduleId: 100,
        countryISO: "PE",
        status: "pending",
      },
      {
        insuredId: "99999",
        scheduleId: 200,
        countryISO: "CL",
        status: "completed",
      },
    ]);

    const event = makeApiEvent({
      httpMethod: "GET",
      path: "/appointments",
    });

    const res = await ListAppointments(event as any);
    const body = JSON.parse(res.body);

    expect(res.statusCode).toBe(200);
    expect(body.status).toBe("ok");
    expect(Array.isArray(body.details)).toBe(true);
    expect(body.details).toHaveLength(2);

    expect(list).toHaveBeenCalledTimes(1);
  });

  it("200 ok: lista vacía", async () => {
    list.mockResolvedValueOnce([]);

    const event = makeApiEvent({
      httpMethod: "GET",
      path: "/appointments",
    });

    const res = await ListAppointments(event as any);
    const body = JSON.parse(res.body);

    expect(res.statusCode).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.details).toEqual([]);

    expect(list).toHaveBeenCalledTimes(1);
  });
});
