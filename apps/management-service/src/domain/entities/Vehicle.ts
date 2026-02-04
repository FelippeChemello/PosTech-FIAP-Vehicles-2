import { randomUUID } from 'crypto';

export interface VehicleProps {
  id?: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  price: number;
  status?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Vehicle {
  public readonly id: string;
  public brand: string;
  public model: string;
  public year: number;
  public color: string;
  public price: number;
  public status: string;
  public readonly createdAt: Date;
  public updatedAt: Date;

  private constructor(props: VehicleProps) {
    this.id = props.id || randomUUID();
    this.brand = props.brand;
    this.model = props.model;
    this.year = props.year;
    this.color = props.color;
    this.price = props.price;
    this.status = props.status || 'available';
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
  }

  static create(props: VehicleProps): Vehicle {
    this.validate(props);
    return new Vehicle(props);
  }

  static reconstitute(props: VehicleProps): Vehicle {
    return new Vehicle(props);
  }

  private static validate(props: VehicleProps): void {
    const currentYear = new Date().getFullYear();
    
    if (!props.brand || props.brand.trim().length === 0) {
      throw new Error('Brand is required');
    }
    
    if (!props.model || props.model.trim().length === 0) {
      throw new Error('Model is required');
    }
    
    if (props.year < 1900 || props.year > currentYear + 1) {
      throw new Error(`Year must be between 1900 and ${currentYear + 1}`);
    }
    
    if (!props.color || props.color.trim().length === 0) {
      throw new Error('Color is required');
    }
    
    if (props.price <= 0) {
      throw new Error('Price must be positive');
    }
  }

  update(props: Partial<VehicleProps>): void {
    if (props.brand !== undefined) this.brand = props.brand;
    if (props.model !== undefined) this.model = props.model;
    if (props.year !== undefined) this.year = props.year;
    if (props.color !== undefined) this.color = props.color;
    if (props.price !== undefined) this.price = props.price;
    this.updatedAt = new Date();
    
    Vehicle.validate(this as VehicleProps);
  }

  markAsReserved(): void {
    if (this.status !== 'available') {
      throw new Error('Vehicle is not available');
    }
    this.status = 'reserved';
    this.updatedAt = new Date();
  }

  markAsSold(): void {
    if (this.status === 'sold') {
      throw new Error('Vehicle is already sold');
    }
    this.status = 'sold';
    this.updatedAt = new Date();
  }

  markAsAvailable(): void {
    this.status = 'available';
    this.updatedAt = new Date();
  }

  isAvailable(): boolean {
    return this.status === 'available';
  }
}
