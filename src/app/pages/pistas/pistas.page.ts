import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButton } from '@ionic/angular/standalone';
import { F1Service } from '../../services/f1';
import { addIcons } from 'ionicons';
import { locationOutline, timerOutline, gitMergeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pistas',
  templateUrl: './pistas.page.html',
  styleUrls: ['./pistas.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButton]
})
export class PistasPage implements OnInit {
  f1 = inject(F1Service);
  pistas: any[] = [];
  expandido: string | null = null;

  constructor() { addIcons({ locationOutline, timerOutline, gitMergeOutline }); }

  ngOnInit() { this.pistas = this.f1.getPistas(); }

  toggle(name: string) {
    this.expandido = this.expandido === name ? null : name;
  }
}
