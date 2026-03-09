
class Producto {

    constructor(nombre, precio, categoria){
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    mostrarDetalle(){
        return "Producto: " + this.nombre +
               " | Precio: $" + this.precio +
               " | Categoría: " + this.categoria;
    }

}


class ProductoElectronico extends Producto{

    constructor(nombre, precio, categoria, garantia){

        super(nombre, precio, categoria); // llama al constructor padre
        this.garantia = garantia;

    }

 
    mostrarDetalle(){

        return "Producto: " + this.nombre +
               " | Precio: $" + this.precio +
               " | Categoría: " + this.categoria +
               " | Garantía: " + this.garantia + " meses";

    }

}


document.getElementById("mostrarProducto").addEventListener("click", function(){

    const producto = new ProductoElectronico(
        "Laptop",
        18000,
        "Electrónica",
        24
    );

    document.getElementById("tarjetaProducto").textContent =
        producto.mostrarDetalle();

});