import { totalizar } from "./totalizador";
describe("Totalizador", () => {
  it("deberia recibir precio y mostrar cantidad de items", () => {
    expect(totalizar(4)).toEqual(4);
  });
});