export type CustomerStatus = "lead" | "active" | "inactive";

export type Customer = {
  id: string;
  name: string;
  phone: string;
  source: string | null;
  note: string | null;
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
};

export type CustomerCreateRecord = {
  id: string;
  name: string;
  phone: string;
  source?: string;
  note?: string;
  status: CustomerStatus;
};

export type CustomerListFilter = {
  status?: CustomerStatus;
};

export type CustomerRepository = {
  listCustomers(filter?: CustomerListFilter): Promise<Customer[]>;
  createCustomer(record: CustomerCreateRecord): Promise<Customer>;
};
