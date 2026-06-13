import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonIcon,
  IonAvatar, IonItem, IonLabel, ToastController, AlertController
} from '@ionic/angular/standalone';
import { DatabaseService, Usuario } from '../../services/database';
import { addIcons } from 'ionicons';
import { personOutline, logOutOutline, createOutline, checkmarkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, IonInput, IonIcon, IonAvatar, IonItem, IonLabel]
})
export class PerfilPage implements OnInit {
  private db = inject(DatabaseService);
  private router = inject(Router);
  private toast = inject(ToastController);
  private alert = inject(AlertController);

  usuario: Usuario | null = null;
  editando = false;
  nomeEdit = '';
  favoriteDriver = '';
  favoriteTeam = '';

  constructor() {
    addIcons({ personOutline, logOutOutline, createOutline, checkmarkOutline });
  }

  ngOnInit() {
    this.usuario = this.db.getUsuarioLogado();
    if (this.usuario) {
      this.nomeEdit = this.usuario.nome;
      this.favoriteDriver = this.usuario.favoriteDriver || '';
      this.favoriteTeam = this.usuario.favoriteTeam || '';
    }
  }

  async salvar() {
    if (!this.nomeEdit.trim()) {
      this.showToast('Nome não pode ser vazio.', 'warning'); return;
    }
    const res = this.db.atualizarPerfil(this.usuario!.id, {
      nome: this.nomeEdit,
      favoriteDriver: this.favoriteDriver,
      favoriteTeam: this.favoriteTeam
    });
    if (res.sucesso) {
      this.usuario = this.db.getUsuarioLogado();
      this.editando = false;
      this.showToast('Perfil atualizado!', 'success');
    }
  }

  async sair() {
    const al = await this.alert.create({
      header: 'Sair',
      message: 'Deseja realmente sair da sua conta?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sair',
          role: 'destructive',
          handler: () => {
            this.db.logout();
            this.router.navigate(['/login']);
          }
        }
      ]
    });
    await al.present();
  }

  private async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'top' });
    await t.present();
  }
}
