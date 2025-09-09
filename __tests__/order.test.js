/**
* Esse trabalho é do grupo G#id
*/

const { Order, Item } = require("../src/order");

describe("Testes iniciais - placeholder", () => {
  test("teste mínimo para validar setup", () => {
    expect(true).toBe(true);
  });
});

describe("Classe Order", () => {
  let item1, item2, item3;

  beforeEach(() => {
    item1 = new Item(1, "Pizza", 30);
    item2 = new Item(2, "Refrigerante", 10);
    item3 = new Item(3, "Salada", 20);
  });

  test("deve inicializar com valores padrão", () => {
    const order = new Order(123);
    expect(order.id).toBe(123);
    expect(order.items).toEqual([]);
    expect(order.paymentMethod).toBe("cash");
    expect(order.status).toBe("created");
    expect(order.total).toBe(0);
  });

  test("deve inicializar com itens e método de pagamento personalizados", () => {
    const order = new Order(1, [item1, item2], "card");
    expect(order.items).toEqual([item1, item2]);
    expect(order.paymentMethod).toBe("card");
    expect(order.total).toBe(40);
  });

  test("calculateTotal soma os preços dos itens", () => {
    const order = new Order(1, [item1, item2]);
    expect(order.calculateTotal()).toBe(40);
  });

  test("addItem adiciona item e atualiza o total", () => {
    const order = new Order(1, [item1]);
    order.addItem(item2);
    expect(order.items).toContain(item2);
    expect(order.total).toBe(40);
  });

  test("removeItem remove item e atualiza o total", () => {
    const order = new Order(1, [item1, item2, item3]);
    order.removeItem(2);
    expect(order.items).toEqual([item1, item3]);
    expect(order.total).toBe(50);
  });

  test("pay altera status para 'paid' se estiver 'created'", () => {
    const order = new Order(1);
    order.pay();
    expect(order.status).toBe("paid");
  });

  test("pay lança erro se não estiver 'created'", () => {
    const order = new Order(1);
    order.status = "paid";
    expect(() => order.pay()).toThrow("Order cannot be paid");
  });

  test("complete altera status para 'completed' se estiver 'paid'", () => {
    const order = new Order(1);
    order.pay();
    order.complete();
    expect(order.status).toBe("completed");
  });

  test("complete lança erro se não estiver 'paid'", () => {
    const order = new Order(1);
    expect(() => order.complete()).toThrow("Order must be paid before it can be completed");
  });

  test("cancel altera status para 'cancelled' se não estiver 'completed'", () => {
    const order = new Order(1);
    order.cancel();
    expect(order.status).toBe("cancelled");
  });

  test("cancel lança erro se estiver 'completed'", () => {
    const order = new Order(1);
    order.pay();
    order.complete();
    expect(() => order.cancel()).toThrow("Completed order cannot be cancelled");
  });
});

describe("Classe Item", () => {
  test("deve inicializar com os valores fornecidos", () => {
    const item = new Item(10, "Hambúrguer", 25);
    expect(item.id).toBe(10);
    expect(item.name).toBe("Hambúrguer");
    expect(item.price).toBe(25);
  });
});

