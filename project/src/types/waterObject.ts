export interface Tenant {
  id: string;
  name: string;
  code: string;
  contractDate: string;
  rentalPayment: number;
  status: 'active' | 'archived';
}

export interface WaterObject {
  id: string;
  name: string;
  cadastralNumber: string;
  location: string;
  territorialCommunity: string;
  generalWaterUse: boolean;
  landCadastralNumber: string;
  area: number;
  tenants: Tenant[];
  aquacultureObjects: AquacultureObject[];
}

export interface AquacultureObject {
  isscaapCode: string;
  nameUkr: string;
  nameLat: string;
}
