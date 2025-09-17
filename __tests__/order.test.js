/**
* Esse trabalho é do grupo G#9
*/

const { Order, Item } = require("../src/order");

describe("Testes iniciais - placeholder", () => {
  test("teste mínimo para validar setup", () => {
    expect(true).toBe(true);
  });
});

describe("Testes relacionados a classe Order", () => {
  let order1, order2, order3;
  let item1,  item2, item3;

  beforeEach(() => {
    item1 = new Item(1, "Sushi", 18);          //ID, nome, preço
    item2 = new Item(2, "Suco Natural", 8);
    item3 = new Item(3, "Sopa", 15);
    order1 = new Order(1, [item1]);      //ID, produto
    order2 = new Order(2, [item1, item2]);
    order3 = new Order(3, []);
  });

  test("Verifica o status de um pedido criado", () =>{
    expect(order1.status).toBe("created");
  });

  test("calcula o total do pedido order1 com 1 item inserido", () => {
    expect(order1.total).toBe(18); // valor esperado do preço total de pedido
  });

  test("calcula o total do pedido order3 com nenhum item inserido", () => {
    expect(order3.total).toBe(0);
  });

  test("adiciona um item e atualizar o valor $ total", () => {
    order2.addItem(item3);    
    expect(order2.total).toBe(41);
  });

  test("remove um item do pedido e atualizar o valor $ total", () => {
    order2.removeItem(2);    // remove o item de ID = 2
    expect(order2.total).toBe(18);
  });
  
  test("marca o pedido order1 como pago", () => {
    order1.pay();
    expect(order1.status).toBe("paid");  // verifica se o pedido order 1 está com status de pago (paid)
  });

  test("marca o pedido order2 como pago", () => {
    order2.pay();
    expect(order2.status).toBe("paid");  // verifica se o pedido order 2 está com status de pago (paid)
  });

  test("imitir erro ao tentar pagar um pedido já pago", () => {
    order1.pay();
    expect(() => order1.pay()).toThrow("Order cannot be paid");
  });

  test("testar o pagamento de um pedido cancelado", () => {
    order1.cancel();
    expect(() => order1.pay()).toThrow("Order cannot be paid");
  });

  test("verifica se o status do pedido está como completo após o pagamento", () => {
    order1.pay();
    order1.complete();
    expect(order1.status).toBe("completed");
  });

  test("emitir erro ao tentar completar um pedido não pago ", () => {
    expect(() => order2.complete()).toThrow("Order must be paid before it can be completed");
  });

  test("cancela um pedido criado", () => {
    order2.cancel();
    expect(order2.status).toBe("cancelled");
  });

  test("não deve cancelar pedido completado", () => {
    order1.pay();
    order1.complete();
    expect(() => order1.cancel()).toThrow("Completed order cannot be cancelled");
  });

  test("verifica o construtor da classe Order", () => {
    const order4 = new Order(4);
    expect(order4.id).toBe(4);
    expect(order4.items).toStrictEqual([]);
    expect(order4.paymentMethod).toBe("cash");
  });

  test("verifica o construtor da classe Item", () => {
    const item4 = new Item(5, "sorvete", 8);
    expect(item4.id).toBe(5);
    expect(item4.name).toBe("sorvete");
    expect(item4.price).toBe(8);
  });

});
