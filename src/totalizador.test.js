import { mostrarCantidad } from "./totalizador";
describe("Totalizador", () => {
  it("deberia recibir una cantidad y mostrar cantidad de items", () => {
    expect(mostrarCantidad(4)).toEqual(4);
  });
  it("deberia recibir una cantidad cualquiera y mostrar cantidad de items", () => {
    expect(mostrarCantidad(10)).toEqual(10);
  });
});