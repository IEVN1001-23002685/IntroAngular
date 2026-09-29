import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeroesIst } from './heroes/heroes-ist/heroes-ist';
import { FormsModule } from '@angular/forms';
import { HeroesFilterPipe } from './heroes/heroes-filter-pipe';
import { OperasBas } from './formularios/operas-bas/operas-bas';
import { Distancia } from './formularios/distancia/distancia';
import { Areas } from './formularios/areas/areas';
import { Usuario } from './formularios/usuario/usuario';
import { Palindromo } from './formularios/palindromo/palindromo';
import { Extension } from './formularios/extension/extension';

@NgModule({
  declarations: [
    App,
    HeroesIst,
    HeroesFilterPipe,
    OperasBas,
    Distancia,
    Areas,
    Usuario,
    Palindromo,
    Extension,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
