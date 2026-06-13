import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent, IonInput, IonButton, IonText, IonSpinner, IonIcon, IonCheckbox,
  ToastController
} from '@ionic/angular/standalone';
import { DatabaseService } from '../../services/database';
import { addIcons } from 'ionicons';
import { personAddOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonInput, IonButton, IonText, IonSpinner, IonIcon, IonCheckbox]
})
export class CadastroPage {
  private db = inject(DatabaseService);
  private router = inject(Router);
  private toast = inject(ToastController);

  nome = '';
  email = '';
  senha = '';
  confirmarSenha = '';
  loading = false;
  showSenha = false;
  showConfirm = false;
  aceiteTermos = false;

  constructor() {
    addIcons({ personAddOutline, eyeOutline, eyeOffOutline });
  }

  async cadastrar() {
    if (!this.nome || !this.email || !this.senha || !this.confirmarSenha) {
      this.showToast('Preencha todos os campos.', 'warning'); return;
    }
    if (this.senha !== this.confirmarSenha) {
      this.showToast('As senhas não coincidem.', 'warning'); return;
    }
    if (this.senha.length < 6) {
      this.showToast('A senha deve ter ao menos 6 caracteres.', 'warning'); return;
    }
    if (!this.aceiteTermos) {
      this.showToast('Aceite os termos para continuar.', 'warning'); return;
    }
    this.loading = true;
    await new Promise(r => setTimeout(r, 600));
    const res = this.db.cadastrar(this.nome, this.email, this.senha);
    this.loading = false;
    if (res.sucesso) {
      this.showToast(res.mensagem, 'success');
      this.router.navigate(['/login']);
    } else {
      this.showToast(res.mensagem, 'danger');
    }
  }

  private async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'top' });
    await t.present();
  }
}
