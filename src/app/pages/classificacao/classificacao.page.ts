import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonAvatar, IonText, IonIcon, IonBadge } from '@ionic/angular/standalone';
import { F1Service, Driver, Team } from '../../services/f1';
import { addIcons } from 'ionicons';
import { trophy } from 'ionicons/icons';

@Component({
  selector: 'app-classificacao',
  templateUrl: './classificacao.page.html',
  styleUrls: ['./classificacao.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonAvatar, IonText, IonIcon, IonBadge]
})
export class ClassificacaoPage implements OnInit {
  f1Service = inject(F1Service);
  segment: 'pilotos' | 'equipes' = 'pilotos';
  
  drivers: Driver[] = [];
  teams: Team[] = [];

  constructor() {
    addIcons({ trophy });
  }

  ngOnInit() {
    this.drivers = this.f1Service.getDrivers().sort((a, b) => b.points - a.points);
    this.teams = this.f1Service.getTeams().sort((a, b) => b.points - a.points);
  }

  segmentChanged(event: any) {
    this.segment = event.detail.value;
  }
}
