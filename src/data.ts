// All data is invented for this demo. No real clients, drivers or trucks.
export type Status = "Pending E-token" | "Driver notified" | "In transit" | "Pending empty return" | "Completed";
export const STATUSES: Status[] = ["Pending E-token", "Driver notified", "In transit", "Pending empty return", "Completed"];

export interface Job {
  id: string; client: string; driver: string; route: string;
  containers: number; status: Status; planned: string; // ISO date (YYYY-MM-DD)
}

const day = (offset: number) => {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const DRIVERS = ["Driver A", "Driver B", "Driver C", "Driver D"];

export const JOBS: Job[] = [
  { id: "J-1001", client: "Acme Freight", driver: "Driver A", route: "Port to Warehouse 3", containers: 2, status: "In transit", planned: day(0) },
  { id: "J-1002", client: "Northwind Trading", driver: "Driver B", route: "Warehouse 1 to Port", containers: 1, status: "Pending E-token", planned: day(-2) },
  { id: "J-1003", client: "Acme Freight", driver: "Driver A", route: "Port to Depot 7", containers: 3, status: "Driver notified", planned: day(1) },
  { id: "J-1004", client: "Globex Logistics", driver: "Driver C", route: "Depot 7 to Port", containers: 2, status: "Pending empty return", planned: day(-1) },
  { id: "J-1005", client: "Northwind Trading", driver: "Driver D", route: "Port to Warehouse 2", containers: 1, status: "Completed", planned: day(-3) },
  { id: "J-1006", client: "Globex Logistics", driver: "Driver A", route: "Warehouse 3 to Depot 7", containers: 2, status: "In transit", planned: day(0) },
  { id: "J-1007", client: "Acme Freight", driver: "Driver B", route: "Port to Warehouse 1", containers: 2, status: "Driver notified", planned: day(2) },
  { id: "J-1008", client: "Initech Shipping", driver: "Driver C", route: "Depot 4 to Port", containers: 1, status: "Pending E-token", planned: day(-4) },
];
