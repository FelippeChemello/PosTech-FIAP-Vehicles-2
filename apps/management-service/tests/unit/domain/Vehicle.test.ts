import { describe, it, expect } from 'vitest';
import { Vehicle } from '../../../src/domain/entities/Vehicle';

describe('Vehicle Entity', () => {
  describe('create', () => {
    it('should create a vehicle with valid data', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      expect(vehicle.id).toBeDefined();
      expect(vehicle.brand).toBe('Toyota');
      expect(vehicle.model).toBe('Corolla');
      expect(vehicle.year).toBe(2023);
      expect(vehicle.color).toBe('Black');
      expect(vehicle.price).toBe(85000);
      expect(vehicle.status).toBe('available');
    });

    it('should throw error for empty brand', () => {
      expect(() =>
        Vehicle.create({
          brand: '',
          model: 'Corolla',
          year: 2023,
          color: 'Black',
          price: 85000,
        })
      ).toThrow('Brand is required');
    });

    it('should throw error for empty model', () => {
      expect(() =>
        Vehicle.create({
          brand: 'Toyota',
          model: '',
          year: 2023,
          color: 'Black',
          price: 85000,
        })
      ).toThrow('Model is required');
    });

    it('should throw error for invalid year (too old)', () => {
      expect(() =>
        Vehicle.create({
          brand: 'Ford',
          model: 'Model T',
          year: 1800,
          color: 'Black',
          price: 50000,
        })
      ).toThrow(/Year must be between/);
    });

    it('should throw error for invalid year (too new)', () => {
      const futureYear = new Date().getFullYear() + 5;
      expect(() =>
        Vehicle.create({
          brand: 'Tesla',
          model: 'Cybertruck',
          year: futureYear,
          color: 'Silver',
          price: 150000,
        })
      ).toThrow(/Year must be between/);
    });

    it('should throw error for empty color', () => {
      expect(() =>
        Vehicle.create({
          brand: 'Toyota',
          model: 'Corolla',
          year: 2023,
          color: '',
          price: 85000,
        })
      ).toThrow('Color is required');
    });

    it('should throw error for non-positive price', () => {
      expect(() =>
        Vehicle.create({
          brand: 'Toyota',
          model: 'Corolla',
          year: 2023,
          color: 'Black',
          price: 0,
        })
      ).toThrow('Price must be positive');

      expect(() =>
        Vehicle.create({
          brand: 'Toyota',
          model: 'Corolla',
          year: 2023,
          color: 'Black',
          price: -1000,
        })
      ).toThrow('Price must be positive');
    });
  });

  describe('update', () => {
    it('should update vehicle properties', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      const originalUpdatedAt = vehicle.updatedAt;

      vehicle.update({
        brand: 'Honda',
        price: 90000,
      });

      expect(vehicle.brand).toBe('Honda');
      expect(vehicle.model).toBe('Corolla');
      expect(vehicle.price).toBe(90000);
      expect(vehicle.updatedAt).not.toBe(originalUpdatedAt);
    });

    it('should validate after update', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      expect(() => {
        vehicle.update({ price: -100 });
      }).toThrow('Price must be positive');
    });
  });

  describe('status transitions', () => {
    it('should mark vehicle as reserved', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsReserved();
      expect(vehicle.status).toBe('reserved');
    });

    it('should throw error when trying to reserve non-available vehicle', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsSold();

      expect(() => vehicle.markAsReserved()).toThrow('Vehicle is not available');
    });

    it('should mark vehicle as sold', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsSold();
      expect(vehicle.status).toBe('sold');
    });

    it('should throw error when marking already sold vehicle as sold', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsSold();

      expect(() => vehicle.markAsSold()).toThrow('Vehicle is already sold');
    });

    it('should mark vehicle as available', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsReserved();
      vehicle.markAsAvailable();
      expect(vehicle.status).toBe('available');
    });
  });

  describe('isAvailable', () => {
    it('should return true for available vehicle', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      expect(vehicle.isAvailable()).toBe(true);
    });

    it('should return false for reserved vehicle', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsReserved();
      expect(vehicle.isAvailable()).toBe(false);
    });

    it('should return false for sold vehicle', () => {
      const vehicle = Vehicle.create({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        color: 'Black',
        price: 85000,
      });

      vehicle.markAsSold();
      expect(vehicle.isAvailable()).toBe(false);
    });
  });
});
