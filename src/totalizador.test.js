import { mostrarCantidad,obtenerNeto } from "./totalizador";
describe("Totalizador", () => {
  it("deberia recibir una cantidad y mostrar cantidad de items", () => {
    expect(mostrarCantidad(4)).toEqual(4);
  });
  it("deberia recibir una cantidad cualquiera y mostrar cantidad de items", () => {
    expect(mostrarCantidad(10)).toEqual(10);
  });
    it("multiplicar el precio por la cantidad de items", () => {
    expect(obtenerNeto(10*15)).toEqual(150);
  });
});