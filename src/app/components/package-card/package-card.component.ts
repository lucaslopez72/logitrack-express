import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Output, input } from '@angular/core';
import { IonBadge, IonButton, IonIcon, IonItem, IonLabel } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

import type { PackageStatus, WarehousePackage } from '../../models/package.model';

export interface StatusChangeEvent {
  id: string;
  newStatus: PackageStatus;
}

@Component({
  selector: 'app-package-card',
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
  imports: [DatePipe, IonBadge, IonButton, IonIcon, IonItem, IonLabel],
})
export class PackageCardComponent {
  // Entrada: el paquete que tiene que pintar (obligatoria y tipada).
  readonly pkg = input.required<WarehousePackage>();

  // Salida: avisa al padre de que hay que cambiar el estado. El componente no toca el servicio.
  @Output() statusChange = new EventEmitter<StatusChangeEvent>();

  readonly statusLabel: Record<PackageStatus, string> = {
    IN_TRANSIT: 'En tránsito',
    INSPECTED: 'Inspeccionado',
    REJECTED: 'Rechazado',
  };

  readonly statusColor: Record<PackageStatus, string> = {
    IN_TRANSIT: 'warning',
    INSPECTED: 'success',
    REJECTED: 'danger',
  };

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }

  changeStatus(newStatus: PackageStatus): void {
    this.statusChange.emit({ id: this.pkg().id, newStatus });
  }
}
