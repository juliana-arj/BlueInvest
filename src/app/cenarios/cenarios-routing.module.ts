import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CenariosPage } from './cenarios.page';

const routes: Routes = [
  {
    path: '',
    component: CenariosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CenariosPageRoutingModule {}
