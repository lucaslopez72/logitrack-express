import { Component, computed, inject, signal } from '@angular/core';
import type {
  SearchbarCustomEvent,
  SelectCustomEvent} from '@ionic/angular';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import type { StatusChangeEvent } from '../components/package-card/package-card.component';
import { PackageCardComponent } from '../components/package-card/package-card.component';
import type { PackagePriority } from '../models/package.model';
import { PackageService } from '../services/package.service';

type PriorityFilter = PackagePriority | 'ALL';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonItem,
    IonItemOption,
    IonItemOptions,
    IonItemSliding,
    IonLabel,
    IonList,
    IonNote,
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    PackageCardComponent,
  ],
})
export class HomePage {
  private readonly packageService = inject(PackageService);

  // Estado de los filtros (signals).
  readonly searchTerm = signal('');
  readonly priorityFilter = signal<PriorityFilter>('ALL');

  // Texto de búsqueda normalizado. Un computed solo avisa a los demás si el resultado cambia
  // (por ejemplo "a" y "A " dan lo mismo), que es lo que hace distinctUntilChanged en RxJS.
  private readonly normalizedTerm = computed(() => this.searchTerm().trim().toUpperCase());

  // Lista que ve el usuario: se recalcula sola cuando cambia el texto, el filtro o los datos.
  readonly visiblePackages = computed(() => {
    const term = this.normalizedTerm();
    const priority = this.priorityFilter();

    return this.packageService
      .packages()
      .filter((pkg) => priority === 'ALL' || pkg.priority === priority)
      .filter((pkg) => pkg.trackingCode.toUpperCase().includes(term));
  });

  onSearch(event: SearchbarCustomEvent): void {
    this.searchTerm.set(event.detail.value ?? '');
  }

  onPriorityChange(event: SelectCustomEvent): void {
    this.priorityFilter.set(event.detail.value as PriorityFilter);
  }

  // El componente hijo avisa con un evento y la página decide qué hacer con el estado.
  onStatusChange(event: StatusChangeEvent): void {
    this.packageService.updateStatus(event.id, event.newStatus);
  }
}
