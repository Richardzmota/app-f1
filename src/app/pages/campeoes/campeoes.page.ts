import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButton } from '@ionic/angular/standalone';
import { F1Service } from '../../services/f1';
import { addIcons } from 'ionicons';
import { trophyOutline, personCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-campeoes',
  templateUrl: './campeoes.page.html',
  styleUrls: ['./campeoes.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButton]
})
export class CampeoesPage implements OnInit {
  f1 = inject(F1Service);
  router = inject(Router);
  campeoes: any[] = [];

  constructor() { addIcons({ trophyOutline, personCircleOutline }); }

  ngOnInit() { this.campeoes = this.f1.getCampeoes(); }
  goProfile() { this.router.navigate(['/perfil']); }
}
