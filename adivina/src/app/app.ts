import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Configuracion } from './model/configuracion';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Datos del formulario (ejercicio 1)
  nombre: string = '';
  apellido: string = '';
  rango: number | null = null;
  intentos: number | null = null;

  // Datos del juego (ejercicio 2)
  configuracion: Configuracion | null = null;
  juegoIniciado: boolean = false;
  juegoTerminado: boolean = false;
  numeroSecreto: number = 0;
  numeroUsuario: number | null = null;
  intentosRestantes: number = 0;
  mensaje: string = '';
  colorMensaje: string = '';

  // Validaciones del formulario
  nombreValido(): boolean {
    return this.nombre.trim() !== '';
  }

  apellidoValido(): boolean {
    return this.apellido.trim() !== '';
  }

  rangoValido(): boolean {
    return this.rango !== null && this.rango >= 4;
  }

  intentosValidos(): boolean {
    return this.intentos !== null && this.intentos >= 1;
  }

  formularioValido(): boolean {
    return this.nombreValido() && this.apellidoValido()
      && this.rangoValido() && this.intentosValidos();
  }

    // Corazones que representan los intentos como vidas
  vidasRestantes(): string {
    return '♥'.repeat(this.intentosRestantes);
  }

  vidasPerdidas(): string {
    let perdidas = 0;
    if (this.configuracion) {
      perdidas = this.configuracion.intentos - this.intentosRestantes;
    }
    return '♥'.repeat(perdidas);
  }

    // Devuelve qué dibujo del caballero toca según cómo va la partida
  imagenCaballero(): string {
    let imagen = 'caballero/completo.svg';
    if (this.configuracion && this.juegoIniciado) {
      let vidas = this.intentosRestantes / this.configuracion.intentos;
      if (this.colorMensaje === 'verde') {
        imagen = 'caballero/victoria.svg';
      } else if (this.intentosRestantes === 0) {
        imagen = 'caballero/calzoncillos.svg';
      } else if (vidas <= 0.34) {
        imagen = 'caballero/sin-coraza.svg';
      } else if (vidas < 1) {
        imagen = 'caballero/sin-casco.svg';
      }
    }
    return imagen;
  }

  // Devuelve lo que dice el caballero en su bocadillo
  textoBocadillo(): string {
    let texto = '¡Rellena tus datos, guerrero!';
    if (this.juegoIniciado) {
      texto = '¡Ongi Etorri ' + this.nombre + '!';
    }
    if (this.mensaje) {
      texto = this.mensaje;
    }
    return texto;
  }

  // Botón "Recoger Datos": crea la configuración y empieza el juego
  recogerDatos(): void {
    this.configuracion = new Configuracion(
      this.nombre, this.apellido, Number(this.rango), Number(this.intentos)
    );
    this.numeroSecreto = Math.floor(Math.random() * this.configuracion.rango);
    this.intentosRestantes = this.configuracion.intentos;
    this.juegoIniciado = true;
  }

  // Botón "Enviar": compara el número del usuario con el secreto
  enviar(): void {
    const numero = Number(this.numeroUsuario);
    const diferencia = this.numeroSecreto - numero;
    this.intentosRestantes--;

    if (numero === this.numeroSecreto) {
      this.mensaje = 'Has Ganado';
      this.colorMensaje = 'verde';
      this.juegoTerminado = true;
    } else if (numero > this.numeroSecreto) {
      this.mensaje = 'Te pasaste';
      this.colorMensaje = 'rojo';
    } else if (diferencia === 1) {
      this.mensaje = 'Caliente';
      this.colorMensaje = 'naranja';
    } else if (diferencia === 2) {
      this.mensaje = 'Templado';
      this.colorMensaje = 'amarillo';
    } else {
      this.mensaje = 'Frío';
      this.colorMensaje = 'azul';
    }

    if (!this.juegoTerminado && this.intentosRestantes === 0) {
      this.mensaje = 'Has perdido. El número era ' + this.numeroSecreto;
      this.colorMensaje = 'rojo';
      this.juegoTerminado = true;
    }
  }
}