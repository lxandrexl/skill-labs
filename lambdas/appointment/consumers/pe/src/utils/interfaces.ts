export interface IAppointmentDAO {
  create(payload: IAppointment): Promise<any>;
  sendEvent(
    bus: string,
    source: string,
    name: string,
    event: any
  ): Promise<any>;
}

export type IAppointment = {
  insuredId: string;
  scheduleId: string;
  countryISO: string;
  status: "pending" | "completed";
};
