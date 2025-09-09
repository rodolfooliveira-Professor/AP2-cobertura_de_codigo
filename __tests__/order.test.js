/**
* Esse trabalho é do grupo G3
*/

const { Order, Item } = require("../src/order");

describe("Item", () => {
  test("deve criar um item com as propriedades corretas", () => {
    const item = new Item(1, "Produto A", 50);
    expect(item.id).toBe(1);
    expect(item.name).toBe("Produto A");
    expect(item.price).toBe(50);
  });
});

describe("Order", () => {
  // Testes para construtor
  describe("constructor", () => {
    test("deve criar um pedido com valores padrão", () => {
      const order = new Order(1);
      expect(order.id).toBe(1);
      expect(order.items).toEqual([]);
      expect(order.paymentMethod).toBe("cash");
      expect(order.status).toBe("created");
      expect(order.total).toBe(0);
    });

    test("deve criar um pedido com valores personalizados", () => {
      const item1 = new Item(1, "Produto A", 50);
      const item2 = new Item(2, "Produto B", 30);
      const order = new Order(1, [item1, item2], "credit_card");
      expect(order.id).toBe(1);
      expect(order.items).toEqual([item1, item2]);
      expect(order.paymentMethod).toBe("credit_card");
      expect(order.status).toBe("created");
      expect(order.total).toBe(80);
    });
  });

  // Testes para calculateTotal
  describe("calculateTotal", () => {
    test("deve calcular o total corretamente para pedido vazio", () => {
      const order = new Order(1);
      expect(order.calculateTotal()).toBe(0);
    });

    test("deve calcular o total corretamente para pedido com itens", () => {
      const item1 = new Item(1, "Produto A", 50);
      const item2 = new Item(2, "Produto B", 30);
      const order = new Order(1, [item1, item2]);
      expect(order.calculateTotal()).toBe(80);
    });
  });

  // Testes para addItem
  describe("addItem", () => {
    test("deve adicionar um item ao pedido e recalcular o total", () => {
      const order = new Order(1);
      const item = new Item(1, "Produto A", 50);
      
      order.addItem(item);
      
      expect(order.items).toContainEqual(item);
      expect(order.total).toBe(50);
    });
  });

  // Testes para removeItem
  describe("removeItem", () => {
    test("deve remover um item existente do pedido e recalcular o total", () => {
      const item1 = new Item(1, "Produto A", 50);
      const item2 = new Item(2, "Produto B", 30);
      const order = new Order(1, [item1, item2]);
      
      order.removeItem(1);
      
      expect(order.items).toHaveLength(1);
      expect(order.items).toContainEqual(item2);
      expect(order.total).toBe(30);
    });

    test("não deve alterar o pedido se o item não existir", () => {
      const item1 = new Item(1, "Produto A", 50);
      const item2 = new Item(2, "Produto B", 30);
      const order = new Order(1, [item1, item2]);
      
      order.removeItem(3); // ID inexistente
      
      expect(order.items).toHaveLength(2);
      expect(order.total).toBe(80);
    });
  });

  // Testes para pay
  describe("pay", () => {
    test("deve marcar o pedido como pago quando o status é 'created'", () => {
      const order = new Order(1);
      
      order.pay();
      
      expect(order.status).toBe("paid");
    });

    test("deve lançar erro ao tentar pagar um pedido que não está com status 'created'", () => {
      const order = new Order(1);
      order.pay(); // Primeiro pagamento
      
      expect(() => order.pay()).toThrow("Order cannot be paid");
      
      order.complete();
      expect(() => order.pay()).toThrow("Order cannot be paid");
      
      const canceledOrder = new Order(2);
      canceledOrder.cancel();
      expect(() => canceledOrder.pay()).toThrow("Order cannot be paid");
    });
  });

  // Testes para complete
  describe("complete", () => {
    test("deve marcar o pedido como completo quando o status é 'paid'", () => {
      const order = new Order(1);
      order.pay();
      
      order.complete();
      
      expect(order.status).toBe("completed");
    });

    test("deve lançar erro ao tentar completar um pedido que não está com status 'paid'", () => {
      const order = new Order(1);
      
      expect(() => order.complete()).toThrow("Order must be paid before it can be completed");
      
      order.cancel();
      expect(() => order.complete()).toThrow("Order must be paid before it can be completed");
    });
  });

  // Testes para cancel
  describe("cancel", () => {
    test("deve marcar o pedido como cancelado quando o status é 'created'", () => {
      const order = new Order(1);
      
      order.cancel();
      
      expect(order.status).toBe("cancelled");
    });

    test("deve marcar o pedido como cancelado quando o status é 'paid'", () => {
      const order = new Order(1);
      order.pay();
      
      order.cancel();
      
      expect(order.status).toBe("cancelled");
    });

    test("deve lançar erro ao tentar cancelar um pedido que está com status 'completed'", () => {
      const order = new Order(1);
      order.pay();
      order.complete();
      
      expect(() => order.cancel()).toThrow("Completed order cannot be cancelled");
    });
  });
});
