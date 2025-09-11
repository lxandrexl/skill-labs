// tests/appointment/http/AppointmentsCreate.spec.ts
import { makeApiEvent } from "../../../../../../tests/factories/api-event";
import { CreateAppointment } from "./handler";

jest.mock("core/xray-bootstrap", () => ({}), { virtual: true });

const create = jest.fn();
const list = jest.fn();
const publish = jest.fn();

jest.mock("../../dao/appointment.ts", () => ({
  AppointmentDAO: jest
    .fn()
    .mockImplementation(() => ({ create, list, publish })),
}));

describe("AppointmentsCreate (POST /appointments)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("201 created: guarda en DynamoDB y publica en SNS", async () => {
    create.mockResolvedValueOnce({
      id: "sch-100-01234",
      status: "pending",
      insuredId: "01234",
      scheduleId: 100,
      countryISO: "PE",
    });
    publish.mockResolvedValueOnce({ MessageId: "mid-1" });

    const event = makeApiEvent({
      httpMethod: "POST",
      path: "/appointments",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        insuredId: "01234",
        scheduleId: "100",
        countryISO: "PE",
      }),
    });

    const res = await CreateAppointment(event as any);
    const body = JSON.parse(res.body);

    expect(res.statusCode).toBe(200);
    expect(body.status).toBe("created");
    expect(body.details).toHaveProperty("insuredId", "01234");

    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        insuredId: "01234",
        scheduleId: "100",
        countryISO: "PE",
      })
    );
    expect(publish).toHaveBeenCalledWith(
      expect.objectContaining({
        insuredId: "01234",
        scheduleId: "100",
        countryISO: "PE",
      }),
      expect.objectContaining({
        countryISO: { DataType: "String", StringValue: "PE" },
      })
    );
  });

  it("200 bad_request si payload inválido", async () => {
    const event = makeApiEvent({
      httpMethod: "POST",
      path: "/appointments",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        insuredId: "1",
        scheduleId: "0",
        countryISO: "AR",
      }), // inválidos
    });

    const res = await CreateAppointment(event as any);
    const body = JSON.parse(res.body);

    expect(res.statusCode).toBe(400);
    expect(body).toMatchObject({
      error: {
        code: "INVR",
        httpStatus: 400,
        message: "Bad Request",
        details: ["countryISO debe ser 'PE' (Perú) o 'AR' (Argentina)"],
      },
      payload: null,
    });
    expect(create).not.toHaveBeenCalled();
    expect(publish).not.toHaveBeenCalled();
  });
});
