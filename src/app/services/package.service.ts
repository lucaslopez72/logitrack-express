import { Service, signal } from '@angular/core';

import type { PackageStatus, WarehousePackage } from '../models/package.model';

@Service()
export class PackageService {
  // Estado privado: solo el servicio puede modificarlo.
  private readonly _packages = signal<WarehousePackage[]>([
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0001-ES',
      destinationHub: 'Madrid',
      weightKg: 12.5,
      priority: 'CRITICAL',
      status: 'IN_TRANSIT',
      timestamp: new Date('2026-11-28T08:15:00'),
    },
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0002-ES',
      destinationHub: 'Barcelona',
      weightKg: 3.2,
      priority: 'STANDARD',
      status: 'IN_TRANSIT',
      timestamp: new Date('2026-11-28T08:22:00'),
    },
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0003-ES',
      destinationHub: 'Valencia',
      weightKg: 0.8,
      priority: 'LOW',
      status: 'INSPECTED',
      timestamp: new Date('2026-11-28T08:40:00'),
    },
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0004-ES',
      destinationHub: 'Sevilla',
      weightKg: 25,
      priority: 'CRITICAL',
      status: 'REJECTED',
      timestamp: new Date('2026-11-28T09:05:00'),
    },
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0005-ES',
      destinationHub: 'Bilbao',
      weightKg: 7.4,
      priority: 'STANDARD',
      status: 'INSPECTED',
      timestamp: new Date('2026-11-28T09:30:00'),
    },
    {
      id: crypto.randomUUID(),
      trackingCode: 'LTK-0006-ES',
      destinationHub: 'Zaragoza',
      weightKg: 1.9,
      priority: 'LOW',
      status: 'IN_TRANSIT',
      timestamp: new Date('2026-11-28T09:48:00'),
    },
  ]);

  // Versión de solo lectura para los componentes.
  readonly packages = this._packages.asReadonly();

  // Cambia el estado de un paquete creando un array nuevo (inmutable).
  updateStatus(id: string, newStatus: PackageStatus): void {
    this._packages.update((list) =>
      list.map((pkg) => (pkg.id === id ? { ...pkg, status: newStatus } : pkg)),
    );
  }
}
