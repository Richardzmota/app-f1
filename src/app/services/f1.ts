import { Injectable } from '@angular/core';

export interface Race {
  id: number;
  name: string;
  country: string;
  circuit: string;
  date: string;
  completed: boolean;
  winner?: string;
  flagUrl?: string;
}

export interface Driver {
  id: number;
  name: string;
  team: string;
  points: number;
  wins: number;
  photoUrl?: string;
  carNumber: number;
}

export interface Team {
  id: number;
  name: string;
  points: number;
  drivers: string[];
  logoUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class F1Service {

  constructor() { }

  getAgenda(): Race[] {
    return [
      { id: 1, name: 'Australian Grand Prix', country: 'Australia', circuit: 'Albert Park Circuit', date: '2026-03-08', completed: true, winner: 'George Russell' },
      { id: 2, name: 'Chinese Grand Prix', country: 'China', circuit: 'Shanghai International Circuit', date: '2026-03-15', completed: true, winner: 'Kimi Antonelli' },
      { id: 3, name: 'Japanese Grand Prix', country: 'Japan', circuit: 'Suzuka International Racing Course', date: '2026-03-29', completed: true, winner: 'Kimi Antonelli' },
      { id: 4, name: 'Miami Grand Prix', country: 'United States', circuit: 'Miami International Autodrome', date: '2026-05-03', completed: true, winner: 'Kimi Antonelli' },
      { id: 5, name: 'Canadian Grand Prix', country: 'Canada', circuit: 'Circuit Gilles-Villeneuve', date: '2026-05-24', completed: true, winner: 'Kimi Antonelli' },
      { id: 6, name: 'Monaco Grand Prix', country: 'Monaco', circuit: 'Circuit de Monaco', date: '2026-06-07', completed: true, winner: 'Kimi Antonelli' },
      { id: 7, name: 'Barcelona-Catalunya Grand Prix', country: 'Spain', circuit: 'Circuit de Barcelona-Catalunya', date: '2026-06-14', completed: false },
      { id: 8, name: 'Austrian Grand Prix', country: 'Austria', circuit: 'Red Bull Ring', date: '2026-06-28', completed: false },
      { id: 9, name: 'British Grand Prix', country: 'Great Britain', circuit: 'Silverstone Circuit', date: '2026-07-05', completed: false },
      { id: 10, name: 'Belgian Grand Prix', country: 'Belgium', circuit: 'Circuit de Spa-Francorchamps', date: '2026-07-19', completed: false },
      { id: 11, name: 'Hungarian Grand Prix', country: 'Hungary', circuit: 'Hungaroring', date: '2026-07-26', completed: false },
      { id: 12, name: 'Dutch Grand Prix', country: 'Netherlands', circuit: 'Circuit Zandvoort', date: '2026-08-23', completed: false },
      { id: 13, name: 'Italian Grand Prix', country: 'Italy', circuit: 'Autodromo Nazionale Monza', date: '2026-09-06', completed: false },
      { id: 14, name: 'Spanish Grand Prix', country: 'Spain', circuit: 'Madring', date: '2026-09-13', completed: false },
      { id: 15, name: 'Azerbaijan Grand Prix', country: 'Azerbaijan', circuit: 'Baku City Circuit', date: '2026-09-26', completed: false },
      { id: 16, name: 'Singapore Grand Prix', country: 'Singapore', circuit: 'Marina Bay Street Circuit', date: '2026-10-11', completed: false },
      { id: 17, name: 'United States Grand Prix', country: 'United States', circuit: 'Circuit of The Americas', date: '2026-10-25', completed: false },
      { id: 18, name: 'Mexico City Grand Prix', country: 'Mexico', circuit: 'Autodromo Hermanos Rodriguez', date: '2026-11-01', completed: false },
      { id: 19, name: 'Sao Paulo Grand Prix', country: 'Brazil', circuit: 'Autodromo Jose Carlos Pace', date: '2026-11-08', completed: false },
      { id: 20, name: 'Las Vegas Grand Prix', country: 'United States', circuit: 'Las Vegas Strip Circuit', date: '2026-11-21', completed: false },
      { id: 21, name: 'Qatar Grand Prix', country: 'Qatar', circuit: 'Lusail International Circuit', date: '2026-11-29', completed: false },
      { id: 22, name: 'Abu Dhabi Grand Prix', country: 'United Arab Emirates', circuit: 'Yas Marina Circuit', date: '2026-12-06', completed: false },
    ];
  }

  getDrivers(): Driver[] {
    return [
      { id: 1, name: 'Kimi Antonelli', team: 'Mercedes', points: 156, wins: 5, carNumber: 12 },
      { id: 2, name: 'Lewis Hamilton', team: 'Ferrari', points: 90, wins: 0, carNumber: 44 },
      { id: 3, name: 'George Russell', team: 'Mercedes', points: 88, wins: 1, carNumber: 63 },
      { id: 4, name: 'Charles Leclerc', team: 'Ferrari', points: 75, wins: 0, carNumber: 16 },
      { id: 5, name: 'Oscar Piastri', team: 'McLaren', points: 58, wins: 0, carNumber: 81 },
      { id: 6, name: 'Lando Norris', team: 'McLaren', points: 58, wins: 0, carNumber: 4 },
      { id: 7, name: 'Max Verstappen', team: 'Red Bull Racing', points: 43, wins: 0, carNumber: 1 },
      { id: 8, name: 'Pierre Gasly', team: 'Alpine', points: 35, wins: 0, carNumber: 10 },
      { id: 9, name: 'Isack Hadjar', team: 'Red Bull Racing', points: 26, wins: 0, carNumber: 6 },
      { id: 10, name: 'Liam Lawson', team: 'Racing Bulls', points: 24, wins: 0, carNumber: 30 },
      { id: 11, name: 'Oliver Bearman', team: 'Haas F1 Team', points: 18, wins: 0, carNumber: 87 },
      { id: 12, name: 'Franco Colapinto', team: 'Alpine', points: 15, wins: 0, carNumber: 43 },
      { id: 13, name: 'Arvid Lindblad', team: 'Racing Bulls', points: 11, wins: 0, carNumber: 41 },
      { id: 14, name: 'Carlos Sainz', team: 'Williams', points: 6, wins: 0, carNumber: 55 },
      { id: 15, name: 'Alexander Albon', team: 'Williams', points: 5, wins: 0, carNumber: 23 },
      { id: 16, name: 'Esteban Ocon', team: 'Haas F1 Team', points: 3, wins: 0, carNumber: 31 },
      { id: 17, name: 'Gabriel Bortoleto', team: 'Audi', points: 2, wins: 0, carNumber: 5 },
      { id: 18, name: 'Fernando Alonso', team: 'Aston Martin', points: 1, wins: 0, carNumber: 14 },
      { id: 19, name: 'Nico Hulkenberg', team: 'Audi', points: 0, wins: 0, carNumber: 27 },
      { id: 20, name: 'Valtteri Bottas', team: 'Cadillac', points: 0, wins: 0, carNumber: 77 },
      { id: 21, name: 'Sergio Perez', team: 'Cadillac', points: 0, wins: 0, carNumber: 11 },
      { id: 22, name: 'Lance Stroll', team: 'Aston Martin', points: 0, wins: 0, carNumber: 18 },
    ];
  }

  getTeams(): Team[] {
    return [
      { id: 1, name: 'Mercedes', points: 244, drivers: ['Kimi Antonelli', 'George Russell'] },
      { id: 2, name: 'Ferrari', points: 165, drivers: ['Lewis Hamilton', 'Charles Leclerc'] },
      { id: 3, name: 'McLaren', points: 116, drivers: ['Oscar Piastri', 'Lando Norris'] },
      { id: 4, name: 'Red Bull Racing', points: 69, drivers: ['Max Verstappen', 'Isack Hadjar'] },
      { id: 5, name: 'Alpine', points: 50, drivers: ['Pierre Gasly', 'Franco Colapinto'] },
      { id: 6, name: 'Racing Bulls', points: 35, drivers: ['Liam Lawson', 'Arvid Lindblad'] },
      { id: 7, name: 'Haas F1 Team', points: 21, drivers: ['Oliver Bearman', 'Esteban Ocon'] },
      { id: 8, name: 'Williams', points: 11, drivers: ['Carlos Sainz', 'Alexander Albon'] },
      { id: 9, name: 'Audi', points: 2, drivers: ['Gabriel Bortoleto', 'Nico Hulkenberg'] },
      { id: 10, name: 'Aston Martin', points: 1, drivers: ['Fernando Alonso', 'Lance Stroll'] },
      { id: 11, name: 'Cadillac', points: 0, drivers: ['Valtteri Bottas', 'Sergio Perez'] },
    ];
  }

  getCampeoes() {
    return [
      { year: 2025, driver: 'Max Verstappen', team: 'Red Bull Racing' },
      { year: 2024, driver: 'Max Verstappen', team: 'Red Bull Racing' },
      { year: 2023, driver: 'Max Verstappen', team: 'Red Bull Racing' },
      { year: 2022, driver: 'Max Verstappen', team: 'Red Bull Racing' },
      { year: 2021, driver: 'Max Verstappen', team: 'Red Bull Racing' },
      { year: 2020, driver: 'Lewis Hamilton', team: 'Mercedes' },
      { year: 2019, driver: 'Lewis Hamilton', team: 'Mercedes' },
      { year: 2018, driver: 'Lewis Hamilton', team: 'Mercedes' },
      { year: 2017, driver: 'Lewis Hamilton', team: 'Mercedes' },
      { year: 2016, driver: 'Nico Rosberg', team: 'Mercedes' },
    ];
  }

  getNoticias() {
    return [
      { id: 1, title: 'Nova regulamentação para motores híbridos aprovada para 2027', date: '2026-06-10', summary: 'A FIA confirmou as novas regras de motor visando maior sustentabilidade e redução de custos para as equipes.' },
      { id: 2, title: 'Calendário de 2027 poderá ter 25 corridas', date: '2026-06-08', summary: 'Rumores indicam que novos circuitos estão sendo avaliados para entrar no calendário da próxima temporada.' },
      { id: 3, title: 'Melhorias de segurança nos capacetes', date: '2026-06-05', summary: 'Novos testes de impacto mostraram eficiência no design aerodinâmico sem sacrificar a segurança.' },
    ];
  }

  getPistas() {
    return [
      { name: 'Albert Park Circuit', country: 'Australia', length: '5.278 km', corners: 14, record: '1:19.813' },
      { name: 'Shanghai International Circuit', country: 'China', length: '5.451 km', corners: 16, record: '1:32.238' },
      { name: 'Suzuka International Racing Course', country: 'Japan', length: '5.807 km', corners: 18, record: '1:30.983' },
      { name: 'Miami International Autodrome', country: 'United States', length: '5.412 km', corners: 19, record: '1:29.708' },
      { name: 'Circuit Gilles-Villeneuve', country: 'Canada', length: '4.361 km', corners: 14, record: '1:13.078' },
      { name: 'Circuit de Monaco', country: 'Monaco', length: '3.337 km', corners: 19, record: '1:12.909' },
      { name: 'Circuit de Barcelona-Catalunya', country: 'Spain', length: '4.657 km', corners: 14, record: '1:16.330' },
      { name: 'Red Bull Ring', country: 'Austria', length: '4.318 km', corners: 10, record: '1:05.619' },
      { name: 'Silverstone Circuit', country: 'Great Britain', length: '5.891 km', corners: 18, record: '1:27.097' },
      { name: 'Circuit de Spa-Francorchamps', country: 'Belgium', length: '7.004 km', corners: 19, record: '1:46.286' },
      { name: 'Hungaroring', country: 'Hungary', length: '4.381 km', corners: 14, record: '1:16.627' },
      { name: 'Circuit Zandvoort', country: 'Netherlands', length: '4.259 km', corners: 14, record: '1:11.097' },
      { name: 'Autodromo Nazionale Monza', country: 'Italy', length: '5.793 km', corners: 11, record: '1:21.046' },
      { name: 'Madring', country: 'Spain', length: '5.474 km', corners: 22, record: 'A definir' },
      { name: 'Baku City Circuit', country: 'Azerbaijan', length: '6.003 km', corners: 20, record: '1:43.009' },
      { name: 'Marina Bay Street Circuit', country: 'Singapore', length: '4.940 km', corners: 19, record: '1:35.867' },
      { name: 'Circuit of The Americas', country: 'United States', length: '5.513 km', corners: 20, record: '1:36.169' },
      { name: 'Autodromo Hermanos Rodriguez', country: 'Mexico', length: '4.304 km', corners: 17, record: '1:17.774' },
      { name: 'Autodromo Jose Carlos Pace', country: 'Brazil', length: '4.309 km', corners: 15, record: '1:10.540' },
      { name: 'Las Vegas Strip Circuit', country: 'United States', length: '6.201 km', corners: 17, record: '1:34.876' },
      { name: 'Lusail International Circuit', country: 'Qatar', length: '5.419 km', corners: 16, record: '1:24.319' },
      { name: 'Yas Marina Circuit', country: 'United Arab Emirates', length: '5.281 km', corners: 16, record: '1:26.103' },
    ];
  }
}
