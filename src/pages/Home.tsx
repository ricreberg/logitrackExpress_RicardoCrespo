import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import type { ReactElement } from 'react';

import { usePackages } from '../hooks/usePackages';
import type { PackageStatus } from '../models/package.model';

const statusLabels: Record<PackageStatus, string> = {
  IN_TRANSIT: 'En tránsito',
  INSPECTED: 'Inspeccionado',
  REJECTED: 'Rechazado',
};

const Home = (): ReactElement => {
  const { packages } = usePackages();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>LogiTrack Express</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h1>Recepción de paquetes</h1>
        <IonList>
          {packages.map((warehousePackage) => (
            <IonItem key={warehousePackage.id}>
              <IonLabel>
                <h2>{warehousePackage.trackingCode}</h2>
                <p>
                  {warehousePackage.destinationHub} · {warehousePackage.weightKg} kg
                </p>
                <p>{statusLabels[warehousePackage.status]}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
