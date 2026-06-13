import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { DatabaseService } from './database';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private db: DatabaseService, private router: Router) {}

  canActivate(): boolean {
    if (this.db.isLogado()) return true;
    this.router.navigate(['/login']);
    return false;
  }
}
