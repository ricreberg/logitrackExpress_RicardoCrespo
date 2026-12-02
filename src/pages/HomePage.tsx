import {
  IonBadge,
  IonContent,
  IonHeader,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { type ReactElement, useMemo, useState } from 'react';

import { usePackages } from '../hooks/usePackages';
import type { PackageStatus, PriorityFilter } from '../models/package.model';
import './HomePage.css';

const statusLabels: Record<PackageStatus, string> = {
  IN_TRANSIT: 'En tránsito',
  INSPECTED: 'Inspeccionado',
  REJECTED: 'Rechazado',
};

const priorities: readonly PriorityFilter[] = ['ALL', 'CRITICAL', 'STANDARD', 'LOW'];

const priorityLabels: Record<PriorityFilter, string> = {
  ALL: 'Todas',
  CRITICAL: 'Crítica',
  STANDARD: 'Estándar',
  LOW: 'Baja',
};

const HomePage = (): ReactElement => {
  const { packages, changeStatus } = usePackages();
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState<PriorityFilter>('ALL');

  const filteredPackages = useMemo(() => {
    const trackingQuery = query.trim().toUpperCase();
    return packages.filter(
      (pkg) => (priority === 'ALL' || pkg.priority === priority) && pkg.trackingCode.includes(trackingQuery),
    );
  }, [packages, priority, query]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>LogiTrack Express</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <div className="warehouse-width">
            <IonSegment
              aria-label="Filtrar por prioridad"
              value={priority}
              onIonChange={(event) => {
                const nextPriority = priorities.find((value) => value === event.detail.value);
                if (nextPriority !== undefined) setPriority(nextPriority);
              }}
            >
              {priorities.map((value) => (
                <IonSegmentButton key={value} value={value}>
                  <IonLabel>{priorityLabels[value]}</IonLabel>
                </IonSegmentButton>
              ))}
            </IonSegment>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <main className="warehouse-width">
          <h1>Recepción de paquetes</h1>
          <IonSearchbar
            aria-label="Buscar por código de seguimiento"
            placeholder="Código de seguimiento"
            value={query}
            onIonInput={(event) => setQuery(event.detail.value ?? '')}
          />
          {filteredPackages.length > 0 ? (
            <IonList aria-label="Paquetes">
              {filteredPackages.map((pkg) => (
                <IonItemSliding key={pkg.id}>
                  <IonItem>
                    <IonLabel>
                      <h2>{pkg.trackingCode}</h2>
                      <p>
                        {pkg.destinationHub} · {pkg.weightKg} kg
                      </p>
                      <p>Prioridad {priorityLabels[pkg.priority].toLowerCase()}</p>
                    </IonLabel>
                    <IonBadge slot="end" className={`status-badge status-badge--${pkg.status.toLowerCase()}`}>
                      {statusLabels[pkg.status]}
                    </IonBadge>
                  </IonItem>
                  <IonItemOptions side="end">
                    <IonItemOption
                      color="success"
                      aria-label={`Inspeccionar ${pkg.trackingCode}`}
                      disabled={pkg.status === 'INSPECTED'}
                      onClick={(event) => {
                        changeStatus({ id: pkg.id, newStatus: 'INSPECTED' });
                        void event.currentTarget.closest('ion-item-sliding')?.close();
                      }}
                    >
                      Inspeccionar
                    </IonItemOption>
                    <IonItemOption
                      color="danger"
                      aria-label={`Rechazar ${pkg.trackingCode}`}
                      disabled={pkg.status === 'REJECTED'}
                      onClick={(event) => {
                        changeStatus({ id: pkg.id, newStatus: 'REJECTED' });
                        void event.currentTarget.closest('ion-item-sliding')?.close();
                      }}
                    >
                      Rechazar
                    </IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
              ))}
            </IonList>
          ) : (
            <section className="empty-state" role="status">
              <h2>No hay paquetes que coincidan</h2>
              <p>Prueba con otro código o cambia el filtro de prioridad.</p>
            </section>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
};

export default HomePage;
