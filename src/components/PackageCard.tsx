import {
  IonBadge,
  IonButton,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
} from '@ionic/react';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { memo, type ReactElement, useRef } from 'react';

import { priorityLabels, statusLabels } from '../constants/packageLabels';
import type { PackageStatusChangeEvent, WarehousePackage } from '../models/package.model';
import './PackageCard.css';

export interface PackageCardProps {
  readonly packageData: WarehousePackage;
  readonly onStatusChange: (event: PackageStatusChangeEvent) => void;
}

// la tarjeta solo pinta y avisa al padre, el estado de la lista vive en HomePage
const PackageCard = ({ packageData, onStatusChange }: PackageCardProps): ReactElement => {
  const slidingRef = useRef<HTMLIonItemSlidingElement>(null);
  const { id, trackingCode, destinationHub, weightKg, priority, status } = packageData;

  const emit = (newStatus: PackageStatusChangeEvent['newStatus']): void => {
    onStatusChange({ id, newStatus });
    void slidingRef.current?.close();
  };

  return (
    <IonItemSliding ref={slidingRef} className="package-card">
      <IonItem lines="full">
        <IonLabel>
          <h2>{trackingCode}</h2>
          <p>
            {destinationHub} · {weightKg} kg
          </p>
          <p>Prioridad {priorityLabels[priority].toLowerCase()}</p>
          <IonBadge className={`status-badge status-badge--${status.toLowerCase()}`}>{statusLabels[status]}</IonBadge>
        </IonLabel>
        <div slot="end" className="package-card__actions">
          <IonButton
            fill="clear"
            color="success"
            aria-label={`Marcar ${trackingCode} como inspeccionado`}
            disabled={status === 'INSPECTED'}
            onClick={() => emit('INSPECTED')}
          >
            <IonIcon slot="icon-only" icon={checkmarkCircleOutline} />
          </IonButton>
          <IonButton
            fill="clear"
            color="danger"
            aria-label={`Marcar ${trackingCode} como rechazado`}
            disabled={status === 'REJECTED'}
            onClick={() => emit('REJECTED')}
          >
            <IonIcon slot="icon-only" icon={closeCircleOutline} />
          </IonButton>
        </div>
      </IonItem>
      <IonItemOptions side="end">
        <IonItemOption
          color="success"
          aria-label={`Inspeccionar ${trackingCode}`}
          disabled={status === 'INSPECTED'}
          onClick={() => emit('INSPECTED')}
        >
          Inspeccionar
        </IonItemOption>
        <IonItemOption
          color="danger"
          aria-label={`Rechazar ${trackingCode}`}
          disabled={status === 'REJECTED'}
          onClick={() => emit('REJECTED')}
        >
          Rechazar
        </IonItemOption>
      </IonItemOptions>
    </IonItemSliding>
  );
};

// con memo solo se vuelve a pintar la tarjeta cuyo paquete ha cambiado
export default memo(PackageCard);
