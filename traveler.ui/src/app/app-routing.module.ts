import {Routes} from '@angular/router';

import {registerResolver} from "./pages/register/register.resolver";
import {bookingsResolver} from "./pages/bookings/bookings.resolver";
import {anyRoleGuard} from "./core/auth/guards/any-role.guard";
import {ownerGuard} from "./core/auth/guards/owner.guard";
import {recommendationsResolver} from "./pages/recommendations/recommendations.resolver";
import {statisticsResolver} from "./pages/statistics/statistics.resolver";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'attractions',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'attractions',
    loadChildren: () => import('./pages/attractions/attractions-routing.module').then(m => m.ATTRACTION_ROUTES),
    canActivate: [anyRoleGuard]
  },

  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(mod => mod.RegisterPage),
    resolve: {details: registerResolver}
  },

  {
    path: 'map',
    loadComponent: () => import('./pages/map/map.page').then(m => m.MapPage),
    canActivate: [anyRoleGuard]
  },
  {
    path: 'bookings',
    loadComponent: () => import('./pages/bookings/bookings.page').then(mod => mod.BookingsPage),
    resolve: {bookings: bookingsResolver},
    canActivate: [anyRoleGuard]
  },
  {
    path: 'statistics',
    loadComponent: () => import('./pages/statistics/statistics.page').then(mod => mod.StatisticsPage),
    resolve: {stats: statisticsResolver},
    canActivate: [ownerGuard]
  },
  {
    path: 'recommendations',
    resolve: {recommendations: recommendationsResolver},
    loadComponent: () => import('./pages/recommendations/recommendations.page').then(mod => mod.RecommendationsPage),
  }
];
