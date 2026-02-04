import { randomUUID } from 'crypto';
import { BusinessRuleError } from '../errors/AppError';

export interface SaleProps {
  id?: string;
  vehicleId: string;
  buyerCpf: string;
  saleDate: Date;
  saleStatus?: string;
  paymentStatus?: string;
  paymentCode?: string;
  totalAmount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Sale {
  public readonly id: string;
  public readonly vehicleId: string;
  public buyerCpf: string;
  public saleDate: Date;
  public saleStatus: string;
  public paymentStatus: string;
  public paymentCode: string;
  public totalAmount: number;
  public readonly createdAt: Date;
  public updatedAt: Date;

  private constructor(props: SaleProps) {
    this.id = props.id || randomUUID();
    this.vehicleId = props.vehicleId;
    this.buyerCpf = props.buyerCpf;
    this.saleDate = props.saleDate;
    this.saleStatus = props.saleStatus || 'reserved';
    this.paymentStatus = props.paymentStatus || 'pending';
    this.paymentCode = props.paymentCode || randomUUID();
    this.totalAmount = props.totalAmount;
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
  }

  static create(props: SaleProps): Sale {
    Sale.validate(props);
    return new Sale(props);
  }

  static reconstitute(props: SaleProps): Sale {
    return new Sale(props);
  }

  private static validate(props: SaleProps): void {
    if (!props.buyerCpf || props.buyerCpf.trim().length === 0) {
      throw new Error('Buyer CPF is required');
    }

    if (!props.saleDate) {
      throw new Error('Sale date is required');
    }

    if (props.totalAmount <= 0) {
      throw new Error('Total amount must be positive');
    }
  }

  approvePayment(): void {
    if (this.paymentStatus === 'approved') {
      throw new BusinessRuleError('Payment is already approved');
    }

    if (this.paymentStatus === 'cancelled') {
      throw new BusinessRuleError('Cannot approve cancelled payment');
    }

    this.paymentStatus = 'approved';
    this.saleStatus = 'completed';
    this.updatedAt = new Date();
  }

  cancelPayment(): void {
    if (this.paymentStatus === 'approved') {
      throw new BusinessRuleError('Cannot cancel approved payment');
    }

    this.paymentStatus = 'cancelled';
    this.saleStatus = 'cancelled';
    this.updatedAt = new Date();
  }

  isPending(): boolean {
    return this.paymentStatus === 'pending';
  }

  isCompleted(): boolean {
    return this.saleStatus === 'completed' && this.paymentStatus === 'approved';
  }

  isCancelled(): boolean {
    return this.saleStatus === 'cancelled';
  }
}
