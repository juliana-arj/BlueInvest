import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Simulacao2Page } from './simulacao2.page';

const routes: Routes = [
  {
    path: '',
    component: Simulacao2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Simulacao2PageRoutingModule {}
