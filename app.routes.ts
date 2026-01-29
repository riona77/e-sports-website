import { Routes } from '@angular/router';

export const routes: Routes = [

  // 🔐 AUTH
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./signin/signin').then(m => m.Signin)
  },

  {
    path: 'signin',   // ✅ REQUIRED
    loadComponent: () =>
      import('./signin/signin').then(m => m.Signin)
  },

  {
    path: 'signup',
    loadComponent: () =>
      import('./signup/signup').then(m => m.Signup)
  },

  // 🏠 DASHBOARD
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard').then(m => m.Dashboard)
  },

  // 🎮 GAMES
  {
    path: 'game',
    loadComponent: () =>
      import('./game/game').then(m => m.Games)
  },

  // 👥 TEAM
  {
    path: 'team',
    loadComponent: () =>
      import('./team/team').then(m => m.Team)
  },

  // 🧠 STRATEGY (spelling fixed & consistent)
  {
    path: 'strategy',
    loadComponent: () =>
      import('./stratergy/stratergy').then(m => m.Strategy)
  },

  // 👤 PROFILE
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/profile').then(m => m.Profile)
  },

  // 🏆 TOURNAMENTS
  {
    path: 'tournaments',
    loadComponent: () =>
      import('./tournaments/tournaments').then(m => m.Tournaments)
  },

  // 📰 BLOG
  {
    path: 'blog',
    loadComponent: () =>
      import('./blog/blog').then(m => m.Blog)
  }

];
