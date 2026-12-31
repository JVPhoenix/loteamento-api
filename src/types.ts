export type LoteServiceType = {
  id: string;
  value: number;
  label: string;
  price: number;
  size: string;
  phase: number;
  situation: string;
  reservedBy?: string;
  reservedFor?: string;
  reservedForContact?: string;
  reservedDate?: string;
};

export type ContractRules = {
  interval?: number;
  dueDay?: number;
  noReadjust?: boolean;
  deferredMonths?: number;
  balance?: number;
  surcharges?: { amount: number; from: number; to?: number; readjust?: boolean }[];
};

export type ClientsServiceType = {
  id: string;
  name: string;
  cpf: string;
  birth: string;
  address: string;
  phone: string;
  digitalContract: string;
  contractNumber: string;
  phase: number;
  lote: string;
  dimension: string;
  price: number;
  plan: number;
  startDate: string;
  paymentList: string[];
  standard: boolean;
  entrance?: number;
  obs?: string;
  status: boolean;
  rules?: ContractRules | null;
};

export type SaleServiceType = {
  loteIds: string[];
  soldBy?: string;
  // Sem "price", vale a soma dos lotes
  client: Omit<ClientsServiceType, "id" | "phase" | "lote" | "dimension" | "price" | "paymentList" | "status"> & {
    price?: number;
  };
};

export type PhotosServiceType = {
  id: string;
  value: number;
  url: string;
  type: string;
  phase: number;
  width?: number;
  height?: number;
};

export type ClientsRequestServiceType = {
  id: string;
  requestType: string;
  name: string;
  cpf: string;
  birth: string;
  address: string;
  phone: string;
  digitalContract: string;
  contractNumber: string;
  phase: number;
  lote: string;
  dimension: string;
  price: number;
  plan: number;
  startDate: string;
  paymentList: string[];
  standard: boolean;
  entrance?: number;
  obs?: string;
  status: boolean;
};
