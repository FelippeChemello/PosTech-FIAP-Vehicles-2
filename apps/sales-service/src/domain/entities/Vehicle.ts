export interface VehicleProps {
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

  constructor(props: VehicleProps) {
    this.id = props.id;
    this.brand = props.brand;
    this.model = props.model;
    this.year = props.year;
    this.color = props.color;
    this.price = props.price;
    this.status = props.status;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  static reconstitute(props: VehicleProps): Vehicle {
    return new Vehicle(props);
  }

  updateStatus(status: string): void {
    this.status = status;
    this.updatedAt = new Date();
  }

  isAvailable(): boolean {
    return this.status === 'available';
  }
}
