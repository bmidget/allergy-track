<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="receive" href="/receive">
          <ion-icon :icon="arrowDownCircleOutline" />
          <ion-label>Receive</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="floor" href="/floor">
          <ion-icon :icon="layersOutline" />
          <ion-label>Floor</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="trace" href="/trace">
          <ion-icon :icon="gitBranchOutline" />
          <ion-label>Trace</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="catalog" href="/catalog">
          <ion-icon :icon="bookOutline" />
          <ion-label>Catalog</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup>
import {
  IonIcon,
  IonLabel,
  IonPage,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/vue';
import {
  arrowDownCircleOutline,
  bookOutline,
  gitBranchOutline,
  layersOutline,
} from 'ionicons/icons';
</script>
