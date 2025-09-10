/**
* Erick Vinicius de Oliveira Lima Matrícula: 2023009833
* Larissa Barbosa da Silva; Matrícula: 2023010208
*/

const { Order, Item } = require("../src/order");

describe("Pedido e Item", () => {
  test("cria um item corretamente", () => {
    const item = new Item(1, "Pizza", 50);
    expect(item.id).toBe(1);
    expect(item.name).toBe("Pizza");
    expect(item.price).toBe(50);
  });

  test("cria um pedido vazio corretamente", () => {
    const order = new Order(1);
    expect(order.id).toBe(1);
    expect(order.items).toEqual([]);
    expect(order.paymentMethod).toBe("cash");
    expect(order.status).toBe("created");
    expect(order.total).toBe(0);
  });

  test("calcula o total corretamente com itens", () => {
    const items = [new Item(1, "Pizza", 30), new Item(2, "Suco", 10)];
    const order = new Order(2, items);
    expect(order.total).toBe(40);
  });

  test("adiciona item e atualiza o total", () => {
    const order = new Order(3);
    const item = new Item(1, "Lasanha", 25);
    order.addItem(item);
    expect(order.items).toContain(item);
    expect(order.total).toBe(25);
  });

  test("remove item e atualiza o total", () => {
    const item1 = new Item(1, "Burger", 20);
    const item2 = new Item(2, "Refrigerante", 5);
    const order = new Order(4, [item1, item2]);
    order.removeItem(1);
    expect(order.items).toEqual([item2]);
    expect(order.total).toBe(5);
  });

  describe("pay()", () => {
    test("marca o pedido como pago se estiver 'created'", () => {
      const order = new Order(5);
      order.pay();
      expect(order.status).toBe("paid");
    });

    test("lança erro se tentar pagar quando não está 'created'", () => {
      const order = new Order(6);
      order.pay();
      expect(() => order.pay()).toThrow("Order cannot be paid");
    });
  });

  describe("complete()", () => {
    test("completa o pedido se já estiver pago", () => {
      const order = new Order(7);
      order.pay();
      order.complete();
      expect(order.status).toBe("completed");
    });

    test("lança erro se tentar completar sem pagar", () => {
      const order = new Order(8);
      expect(() => order.complete()).toThrow(
        "Order must be paid before it can be completed"
      );
    });
  });

  describe("cancel()", () => {
    test("cancela o pedido se não estiver 'completed'", () => {
      const order = new Order(9);
      order.cancel();
      expect(order.status).toBe("cancelled");
    });

    test("lança erro ao cancelar pedido já 'completed'", () => {
      const order = new Order(10);
      order.pay();
      order.complete();
      expect(() => order.cancel()).toThrow(
        "Completed order cannot be cancelled"
      );
    });
  });
});
