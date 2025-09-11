export interface IAppointmentDAO {
  create(payload: IAppointment): Promise<any>;
  list(): Promise<any>;
  publish(message: IAppointment, messageAttributes: {}): Promise<any>;
}

export type IAppointment = {
  insuredId: string;
  scheduleId: string;
  countryISO: string;
  status: "pending" | "completed";
};
