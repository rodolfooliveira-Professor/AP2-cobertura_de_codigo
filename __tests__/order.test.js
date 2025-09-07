/**
* Esse trabalho é do grupo G1
1. Darlan Almeida Barroso/ 2023011303
2. Paulo Gonçalo Farias Gonçalves/ 2023011798
3. Francisco Jeferson da Silva Dantas/ 2023011706
4. Maria Welaine Dantas Angelo/ 2023011789
*/

const { Order, Item } = require("../src/order");

describe("Testes iniciais - placeholder", () => {
  test("teste mínimo para validar setup", () => {
    expect(true).toBe(true);
  });
});



















test("deve remover item e atualizar o total", () => {
    const item1 = new Item(1, "A", 10);
    const item2 = new Item(2, "B", 20);
    const order = new Order(1, [item1, item2]);
    order.removeItem(1);
    expect(order.items).toHaveLength(1);
    expect(order.total).toBe(20);
  });

  test("deve pagar pedido criado", () => {
    const order = new Order(1, []);
    order.pay();
    expect(order.status).toBe("paid");
  });

  test("não deve pagar pedido que não esteja 'created'", () => {
    const order = new Order(1, []);
    order.pay();
    expect(() => order.pay()).toThrow("Order cannot be paid");
  });
