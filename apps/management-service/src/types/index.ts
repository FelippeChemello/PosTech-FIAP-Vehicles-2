export interface VehicleSyncDTO {
  id: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  price: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HttpClientConfig {
  baseURL: string;
  timeout?: number;
}
