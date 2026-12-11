import {
  IonContent,
  IonHeader,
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

import PackageCard from '../components/PackageCard';
import { priorityLabels } from '../constants/packageLabels';
import { usePackages } from '../hooks/usePackages';
import type { PriorityFilter } from '../models/package.model';
import './HomePage.css';

const priorities: readonly PriorityFilter[] = ['ALL', 'CRITICAL', 'STANDARD', 'LOW'];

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
                // changeStatus ya es estable por useCallback y así memo no repinta las demás tarjetas
                <PackageCard key={pkg.id} packageData={pkg} onStatusChange={changeStatus} />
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
