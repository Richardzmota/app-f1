import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { F1Service, Race } from '../../services/f1';
import { addIcons } from 'ionicons';
import { locationOutline, checkmarkCircleOutline, timeOutline, trophyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.page.html',
  styleUrls: ['./agenda.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class AgendaPage implements OnInit {
  f1Service = inject(F1Service);
  races: Race[] = [];

  constructor() {
    addIcons({ locationOutline, checkmarkCircleOutline, timeOutline, trophyOutline });
  }

  ngOnInit() {
    this.races = this.f1Service.getAgenda();
  }
}
