import { mostrarCantidad,obtenerNeto,obtenerImpuesto } from "./totalizador";
describe("Totalizador", () => {
  it("deberia recibir una cantidad y mostrar cantidad de items", () => {
    expect(mostrarCantidad(4)).toEqual(4);
  });
  it("deberia recibir una cantidad cualquiera y mostrar cantidad de items", () => {
    expect(mostrarCantidad(10)).toEqual(10);
  });
    it("multiplicar el precio por la cantidad de items", () => {
    expect(obtenerNeto(10,15)).toEqual(150);
  });
  it("multiplicar el cualquier precio por cualquier cantidad de items", () => {
    expect(obtenerNeto(7,4.5)).toEqual(31.5);
  });
    it("mostrar la tasa de impuestos de Utah", () => {
    expect(obtenerImpuesto("Utah")).toEqual(6.65);
  });
  it("mostrar la tasa de impuestos de Nevada", () => {
    expect(obtenerImpuesto("Nevada")).toEqual(8);
  });
    it("mostrar la tasa de cualquier estado", () => {
    expect(obtenerImpuesto("Texas")).toEqual(6.25);
  });
});