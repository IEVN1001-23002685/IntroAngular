import { Component } from '@angular/core';

@Component({
  selector: 'app-extension',
  standalone: false,
  templateUrl: './extension.html',
})

export class Extension {
  nombre: string = ''
  cantidadCompradores: number = 0
  tarjetaCineco: boolean = true
  tarjetaCinecoNo: boolean = false
  cantidadBoletas: number = 0
  valorPagar: number = 0
  boleta: number = 12.000
  mensaje: string = ''

  procesar(): void {
    if (this.cantidadCompradores == 1 && this.cantidadBoletas > 7) {
      this.mensaje = 'Solo puedes comprar 7 o menos boletas'
    } else {
      if (this.cantidadBoletas > 5) {
        this.valorPagar = this.boleta * this.cantidadBoletas;
        this.valorPagar = this.valorPagar * 0.85
      } else if (this.cantidadBoletas >= 3 && this.cantidadBoletas <= 5) {
        this.valorPagar = this.boleta * this.cantidadBoletas;
        this.valorPagar = this.valorPagar * 0.90
      } else {
        this.valorPagar = this.boleta * this.cantidadBoletas;
      } if (this.tarjetaCineco) {
        this.valorPagar *= 0.90
      } if (this.tarjetaCineco) {
        this.valorPagar *= 0.90
      }
    }
  }

  salir(): void {
    this.nombre = ''
    this.cantidadCompradores = 0
    this.tarjetaCineco = false
    this.tarjetaCinecoNo = false
    this.cantidadBoletas = 0
    this.valorPagar = 0
  }
}