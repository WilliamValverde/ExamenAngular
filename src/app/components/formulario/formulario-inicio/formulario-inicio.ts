import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../../core/services/producto';
import { Producto } from '../../../core/modelo/producto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-inicio',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-inicio.html',
  styleUrl: './formulario-inicio.css'
})
export class FormularioInicio implements OnInit {
  productos: Producto[] = [];
  nombre = '';
  cantidad!: number;
  precio!: number;

  editandoId: number | null = null;
  editNombre = '';
  editCantidad!: number;
  editPrecio!: number;

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.productoService.productos$.subscribe(data => this.productos = data);
  }

  agregar() {
    if (!this.nombre || !this.cantidad || !this.precio) return;

    const nuevo: Producto = {
      id: 0,
      nombre: this.nombre,
      cantidad: this.cantidad,
      precio: this.precio
    };
    this.productoService.agregarProducto(nuevo);

    this.nombre = '';
    this.cantidad = 0;
    this.precio = 0;
  }

  eliminar(id: number) {
    this.productoService.eliminarProducto(id);
  }

  editar(producto: Producto) {
    this.editandoId = producto.id;
    this.editNombre = producto.nombre;
    this.editCantidad = producto.cantidad;
    this.editPrecio = producto.precio;
  }

  guardar() {
    if (this.editandoId !== null) {
      const actualizado: Producto = {
        id: this.editandoId,
        nombre: this.editNombre,
        cantidad: this.editCantidad,
        precio: this.editPrecio
      };
      this.productoService.editarProducto(actualizado);
      this.editandoId = null;
    }
  }
}
