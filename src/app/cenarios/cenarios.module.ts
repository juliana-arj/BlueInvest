import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CenariosPageRoutingModule } from './cenarios-routing.module';

import { CenariosPage } from './cenarios.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CenariosPageRoutingModule
  ],
  declarations: [CenariosPage]
})
export class CenariosPageModule {}
