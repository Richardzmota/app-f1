import { Component, EnvironmentInjector, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendar, trophy, newspaper, medal, map, logOutOutline } from 'ionicons/icons';
import { DatabaseService } from '../services/database';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);
  private db = inject(DatabaseService);
  private router = inject(Router);

  constructor() {
    addIcons({ calendar, trophy, newspaper, medal, map, logOutOutline });
  }

  logout() {
    this.db.logout();
    this.router.navigate(['/login']);
  }
}
