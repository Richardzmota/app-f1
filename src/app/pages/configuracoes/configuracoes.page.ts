import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonToggle, IonIcon, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, notificationsOutline, contrastOutline, languageOutline, informationCircleOutline, shieldCheckmarkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.page.html',
  styleUrls: ['./configuracoes.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonToggle, IonIcon, IonButton]
})
export class ConfiguracoesPage {
  notificacoes = true;
  modoEscuro = true;
  atualizacoes = false;

  constructor() {
    addIcons({ personOutline, notificationsOutline, contrastOutline, languageOutline, informationCircleOutline, shieldCheckmarkOutline });
  }
}
