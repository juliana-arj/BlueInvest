import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Simulacao2PageRoutingModule } from './simulacao2-routing.module';

import { Simulacao2Page } from './simulacao2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Simulacao2PageRoutingModule
  ],
  declarations: [Simulacao2Page]
})
export class Simulacao2PageModule {}
