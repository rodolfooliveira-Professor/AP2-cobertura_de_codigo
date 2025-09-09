const { Order, Item } = require("../src/order");

test("criar item deve guardar id, nome e preço", () => {
  const item = new Item(1, "Banana", 5);
  expect(item.id).toBe(1);
  expect(item.name).toBe("Banana");
  expect(item.price).toBe(5);
});

test("pedido vazio começa com total 0", () => {
  const order = new Order(1);
  expect(order.total).toBe(0);
  expect(order.status).toBe("created");
});

test("pedido com itens soma valores", () => {
  const item1 = new Item(1, "A", 10);
  const item2 = new Item(2, "B", 20);
  const order = new Order(2, [item1, item2]);
  expect(order.total).toBe(30);
});

test("adicionar item aumenta total", () => {
  const item1 = new Item(1, "A", 10);
  const item2 = new Item(2, "B", 20);
  const order = new Order(3, [item1]);
  order.addItem(item2);
  expect(order.total).toBe(30);
});

test("remover item existente", () => {
  const item1 = new Item(1, "A", 10);
  const item2 = new Item(2, "B", 20);
  const order = new Order(4, [item1, item2]);
  order.removeItem(1);
  expect(order.total).toBe(20);
});

test("remover item que não existe não quebra", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(5, [item1]);
  order.removeItem(999);
  expect(order.total).toBe(10);
});

test("pagar pedido criado muda status para paid", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(6, [item1]);
  order.pay();
  expect(order.status).toBe("paid");
});

test("não pode pagar duas vezes", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(7, [item1]);
  order.pay();
  expect(() => order.pay()).toThrow();
});

test("completar só funciona depois de pagar", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(8, [item1]);
  expect(() => order.complete()).toThrow();
});

test("completar pedido pago", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(9, [item1]);
  order.pay();
  order.complete();
  expect(order.status).toBe("completed");
});

test("cancelar pedido criado", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(10, [item1]);
  order.cancel();
  expect(order.status).toBe("cancelled");
});

test("cancelar pedido pago", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(11, [item1]);
  order.pay();
  order.cancel();
  expect(order.status).toBe("cancelled");
});

test("não pode cancelar pedido completado", () => {
  const item1 = new Item(1, "A", 10);
  const order = new Order(12, [item1]);
  order.pay();
  order.complete();
  expect(() => order.cancel()).toThrow();
});

