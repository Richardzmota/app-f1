import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonInput, IonButton, IonSpinner, IonIcon, ToastController } from '@ionic/angular/standalone';
import { DatabaseService } from '../../services/database';
import { addIcons } from 'ionicons';
import { keyOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-recuperar-senha',
  templateUrl: './recuperar-senha.page.html',
  styleUrls: ['./recuperar-senha.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonInput, IonButton, IonSpinner, IonIcon]
})
export class RecuperarSenhaPage {
  private db = inject(DatabaseService);
  private router = inject(Router);
  private toast = inject(ToastController);

  email = '';
  novaSenha = '';
  confirmarSenha = '';
  loading = false;
  showSenha = false;
  etapa: 1 | 2 = 1;

  constructor() {
    addIcons({ keyOutline, eyeOutline, eyeOffOutline });
  }

  verificarEmail() {
    if (!this.email) { this.showToast('Informe seu e-mail.', 'warning'); return; }
    const usuarios = this.db.listarUsuarios();
    const encontrado = usuarios.find(u => u.email.toLowerCase() === this.email.toLowerCase());
    if (!encontrado) { this.showToast('E-mail não encontrado.', 'danger'); return; }
    this.etapa = 2;
  }

  async redefinir() {
    if (!this.novaSenha || !this.confirmarSenha) { this.showToast('Preencha todos os campos.', 'warning'); return; }
    if (this.novaSenha !== this.confirmarSenha) { this.showToast('As senhas não coincidem.', 'warning'); return; }
    if (this.novaSenha.length < 6) { this.showToast('Senha deve ter ao menos 6 caracteres.', 'warning'); return; }
    this.loading = true;
    await new Promise(r => setTimeout(r, 600));
    const res = this.db.recuperarSenha(this.email, this.novaSenha);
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
