import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent, IonInput, IonButton, IonText, IonSpinner, IonIcon,
  ToastController
} from '@ionic/angular/standalone';
import { DatabaseService } from '../../services/database';
import { addIcons } from 'ionicons';
import { logInOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonInput, IonButton, IonText, IonSpinner, IonIcon]
})
export class LoginPage {
  private db = inject(DatabaseService);
  private router = inject(Router);
  private toast = inject(ToastController);

  email = '';
  senha = '';
  loading = false;
  showSenha = false;

  constructor() {
    addIcons({ logInOutline, eyeOutline, eyeOffOutline });
  }

  async entrar() {
    if (!this.email || !this.senha) {
      this.showToast('Preencha todos os campos.', 'warning');
      return;
    }
    this.loading = true;
    await new Promise(r => setTimeout(r, 600));
    const res = this.db.login(this.email, this.senha);
    this.loading = false;
    if (res.sucesso) {
      this.router.navigate(['/tabs/agenda']);
    } else {
      this.showToast(res.mensagem, 'danger');
    }
  }

  private async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'top' });
    await t.present();
  }
}
