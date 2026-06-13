import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon } from '@ionic/angular/standalone';
import { F1Service } from '../../services/f1';
import { addIcons } from 'ionicons';
import { personCircleOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-noticias',
  templateUrl: './noticias.page.html',
  styleUrls: ['./noticias.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon]
})
export class NoticiasPage implements OnInit {
  f1 = inject(F1Service);
  router = inject(Router);
  noticias: any[] = [];

  constructor() { addIcons({ personCircleOutline, settingsOutline }); }

  ngOnInit() { this.noticias = this.f1.getNoticias(); }
  goProfile() { this.router.navigate(['/perfil']); }
  goConfig() { this.router.navigate(['/configuracoes']); }
}
