import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'simulacao',
    loadChildren: () => import('./simulacao/simulacao.module').then( m => m.SimulacaoPageModule)
  },
  {
    path: 'integrantes',
    loadChildren: () => import('./integrantes/integrantes.module').then( m => m.IntegrantesPageModule)
  },
  {
    path: 'sobre',
    loadChildren: () => import('./sobre/sobre.module').then( m => m.SobrePageModule)
  },
  {
    path: 'investimentos',
    loadChildren: () => import('./investimentos/investimentos.module').then( m => m.InvestimentosPageModule)
  },
  {
    path: 'cenarios',
    loadChildren: () => import('./cenarios/cenarios.module').then( m => m.CenariosPageModule)
  },
  {
    path: 'simulacao2',
    loadChildren: () => import('./simulacao2/simulacao2.module').then( m => m.Simulacao2PageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
