export function mostrarCantidad(cant){
    return cant;
}
export function obtenerNeto(cant,precio){
    return cant*precio;
}
export function obtenerImpuesto(estado){
    switch(estado){
        case "Utah":
            return 6.65
        case "Nevada":
            return 8


    };
}