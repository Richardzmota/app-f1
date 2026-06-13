import { Injectable } from '@angular/core';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
  criadoEm: string;
  favoriteDriver?: string;
  favoriteTeam?: string;
}

const DB_KEY = 'f1_usuarios';
const LOGGED_KEY = 'f1_usuario_logado';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  private getDb(): Usuario[] {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      return JSON.parse(raw);
    } else {
      // Cria usuário inicial de teste se o banco estiver vazio
      const initialUser: Usuario = {
        id: 'user_1',
        nome: 'Admin F1',
        email: 'admin@f1.com',
        senha: '123',
        criadoEm: new Date().toISOString(),
        favoriteDriver: 'Ayrton Senna',
        favoriteTeam: 'McLaren'
      };
      this.saveDb([initialUser]);
      return [initialUser];
    }
  }

  private saveDb(usuarios: Usuario[]): void {
    localStorage.setItem(DB_KEY, JSON.stringify(usuarios));
    // Regra 4: Os dados incluidos no banco de dados devem ser impressos
    console.log('=== DADOS IMPRESSOS DO BANCO DE DADOS ===');
    console.table(usuarios);
  }

  // ── CADASTRO ──────────────────────────────────────────────
  cadastrar(nome: string, email: string, senha: string): { sucesso: boolean; mensagem: string } {
    const usuarios = this.getDb();
    const existe = usuarios.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existe) {
      return { sucesso: false, mensagem: 'E-mail já cadastrado.' };
    }
    const novoUsuario: Usuario = {
      id: Date.now().toString(),
      nome,
      email,
      senha,
      criadoEm: new Date().toISOString()
    };
    usuarios.push(novoUsuario);
    this.saveDb(usuarios);
    return { sucesso: true, mensagem: 'Cadastro realizado com sucesso!' };
  }

  // ── LOGIN ─────────────────────────────────────────────────
  login(email: string, senha: string): { sucesso: boolean; mensagem: string; usuario?: Usuario } {
    const usuarios = this.getDb();
    const usuario = usuarios.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
    );
    if (!usuario) {
      return { sucesso: false, mensagem: 'E-mail ou senha incorretos.' };
    }
    localStorage.setItem(LOGGED_KEY, JSON.stringify(usuario));
    return { sucesso: true, mensagem: 'Login realizado!', usuario };
  }

  // ── RECUPERAR SENHA ───────────────────────────────────────
  recuperarSenha(email: string, novaSenha: string): { sucesso: boolean; mensagem: string } {
    const usuarios = this.getDb();
    const idx = usuarios.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) {
      return { sucesso: false, mensagem: 'E-mail não encontrado.' };
    }
    usuarios[idx].senha = novaSenha;
    this.saveDb(usuarios);
    return { sucesso: true, mensagem: 'Senha alterada com sucesso!' };
  }

  // ── SESSÃO ────────────────────────────────────────────────
  getUsuarioLogado(): Usuario | null {
    const raw = localStorage.getItem(LOGGED_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  logout(): void {
    localStorage.removeItem(LOGGED_KEY);
  }

  isLogado(): boolean {
    return !!localStorage.getItem(LOGGED_KEY);
  }

  // ── ATUALIZAR PERFIL ──────────────────────────────────────
  atualizarPerfil(id: string, dados: Partial<Usuario>): { sucesso: boolean; mensagem: string } {
    const usuarios = this.getDb();
    const idx = usuarios.findIndex(u => u.id === id);
    if (idx === -1) return { sucesso: false, mensagem: 'Usuário não encontrado.' };
    usuarios[idx] = { ...usuarios[idx], ...dados };
    this.saveDb(usuarios);
    localStorage.setItem(LOGGED_KEY, JSON.stringify(usuarios[idx]));
    return { sucesso: true, mensagem: 'Perfil atualizado!' };
  }

  // ── TODOS USUÁRIOS (para exibir dados do banco) ───────────
  listarUsuarios(): Usuario[] {
    return this.getDb();
  }
}
