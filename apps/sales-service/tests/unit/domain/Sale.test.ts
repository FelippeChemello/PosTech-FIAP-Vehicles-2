import { describe, it, expect } from 'vitest';
import { Sale } from '../../../src/domain/entities/Sale';
import { BusinessRuleError } from '../../../src/domain/errors/AppError';

describe('Sale Entity', () => {
  describe('create', () => {
    it('should create a sale with valid data', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      expect(sale.id).toBeDefined();
      expect(sale.vehicleId).toBe('123e4567-e89b-12d3-a456-426614174000');
      expect(sale.buyerCpf).toBe('123.456.789-00');
      expect(sale.totalAmount).toBe(85000);
      expect(sale.saleStatus).toBe('reserved');
      expect(sale.paymentStatus).toBe('pending');
      expect(sale.paymentCode).toBeDefined();
    });

    it('should throw error for empty buyer CPF', () => {
      expect(() =>
        Sale.create({
          vehicleId: '123e4567-e89b-12d3-a456-426614174000',
          buyerCpf: '',
          saleDate: new Date(),
          totalAmount: 85000,
        })
      ).toThrow('Buyer CPF is required');
    });

    it('should throw error for non-positive total amount', () => {
      expect(() =>
        Sale.create({
          vehicleId: '123e4567-e89b-12d3-a456-426614174000',
          buyerCpf: '123.456.789-00',
          saleDate: new Date(),
          totalAmount: 0,
        })
      ).toThrow('Total amount must be positive');
    });
  });

  describe('approvePayment', () => {
    it('should approve pending payment', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      sale.approvePayment();

      expect(sale.paymentStatus).toBe('approved');
      expect(sale.saleStatus).toBe('completed');
    });

    it('should throw error when approving already approved payment', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      sale.approvePayment();

      expect(() => sale.approvePayment()).toThrow(BusinessRuleError);
      expect(() => sale.approvePayment()).toThrow('Payment is already approved');
    });

    it('should throw error when approving cancelled payment', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      sale.cancelPayment();

      expect(() => sale.approvePayment()).toThrow(BusinessRuleError);
      expect(() => sale.approvePayment()).toThrow('Cannot approve cancelled payment');
    });
  });

  describe('cancelPayment', () => {
    it('should cancel pending payment', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      sale.cancelPayment();

      expect(sale.paymentStatus).toBe('cancelled');
      expect(sale.saleStatus).toBe('cancelled');
    });

    it('should throw error when cancelling approved payment', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      sale.approvePayment();

      expect(() => sale.cancelPayment()).toThrow(BusinessRuleError);
      expect(() => sale.cancelPayment()).toThrow('Cannot cancel approved payment');
    });
  });

  describe('status methods', () => {
    it('should return correct status with isPending', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      expect(sale.isPending()).toBe(true);

      sale.approvePayment();
      expect(sale.isPending()).toBe(false);
    });

    it('should return correct status with isCompleted', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      expect(sale.isCompleted()).toBe(false);

      sale.approvePayment();
      expect(sale.isCompleted()).toBe(true);
    });

    it('should return correct status with isCancelled', () => {
      const sale = Sale.create({
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        buyerCpf: '123.456.789-00',
        saleDate: new Date(),
        totalAmount: 85000,
      });

      expect(sale.isCancelled()).toBe(false);

      sale.cancelPayment();
      expect(sale.isCancelled()).toBe(true);
    });
  });
});
