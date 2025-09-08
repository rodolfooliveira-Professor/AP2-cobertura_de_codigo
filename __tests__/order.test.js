/**
* Esse trabalho é do grupo G#12

Antonio Harisson Alencar Ferreira / 2023018770
Francisco Renato Alves do Nascimento / 2023009628
José Valbério da Silva Sousa / 2023009691

*/

// Testes para a classe 'Order'
const { Order, Item } = require("../src/order");

describe("Order", () => {
    // Teste de criação de um pedido
    test("deve criar um pedido e calcula o preço total", () => {
        const item1 = new Item(1, "Pizza", 50);
        const item2 = new Item(2, "Soda", 10);
        const order = new Order(1, [item1, item2]);

        expect(order.id).toBe(1);
        expect(order.items).toEqual([item1, item2]);
        expect(order.total).toBe(60);
        expect(order.status).toBe("created");

      });

    // Teste para adicionar um item ao pedido
    test("deve adicionar um item e atualizar o preço total", () => {
        // Preparação: Cria um pedido com um único item
        const initialItem = new Item(1, "Pizza", 50);
        const order = new Order(1, [initialItem]);
        
        // Ação: Adiciona um novo item ao pedido
        const newItem = new Item(2, "Soda", 10);
        order.addItem(newItem);

        // Verificação: O pedido deve ter 2 itens e o total deve ser 60
        expect(order.items).toEqual([initialItem, newItem]);
        expect(order.total).toBe(60);
    });

    // Teste para remover um item do pedido
    test("deve remover um item a atualiza o preço total", () => {
        // Preparação: Cria um pedido com três itens
        const item1 = new Item(1, "Pizza", 50);
        const item2 = new Item(2, "Soda", 10);
        const item3 = new Item(3, "Salad", 20);
        const order = new Order(1, [item1, item2, item3]);

        // Ação: Remova o item com ID 2 (a Soda)
        order.removeItem(2);

        // Verificação
        expect(order.items).toEqual([item1, item3]);
        expect(order.total).toBe(70); // O total agora é 50 (Pizza) + 20 (Salad)
    });

    // Teste para o cenário de sucesso do método pay()
    test("deve mudar o status para pago quando o pedido for criado", () => {
        // Preparação: Cria um pedido no estado padrão "created"
        const order = new Order(1, [new Item(1, "Item", 10)]);

        // Ação: Chama o método pay()
        order.pay();

        // Verificação
        expect(order.status).toBe("paid");
    });

    // Teste para o cenário de falha do método pay()
    test("deve gerar um erro se pagar for chamado em um pedido não criado", () => {
        // Preparação: Cria um pedido e paga para que ele não esteja mais no status "created"
        const order = new Order(1, [new Item(1, "Item", 10)]);
        order.pay(); // Agora o status é "paid"

        // Verificação
        expect(() => order.pay()).toThrow("Order cannot be paid");
    });

    // Teste para o cenário de sucesso do método complete()
    test("deve mudar o status para concluído quando o pedido for pago", () => {
        // Preparação: Cria um pedido e muda seu status para 'paid'
        const order = new Order(1, [new Item(1, "Item", 10)]);
        order.pay(); 

        // Ação: Chama o método complete()
        order.complete();

        // Verificação: O status do pedido deve ser 'completed'
        expect(order.status).toBe("completed");
    });

    // Teste para o cenário de falha do método complete()
    test("deve gerar um erro se complete for chamado em um pedido não pago", () => {
        // Preparação: Cria um pedido que está no status 'created'
        const order = new Order(1, [new Item(1, "Item", 10)]);

        // Verificação
        expect(() => order.complete()).toThrow("Order must be paid before it can be completed");
    });

    // Teste para o cenário de sucesso do método cancel()
    test("deve mudar o status para cancelado se o pedido não for concluído", () => {
        // Preparação: Cria um pedido que está no status 'created'
        const order = new Order(1, [new Item(1, "Item", 10)]);

        // Ação: Chame o método cancel()
        order.cancel();

        // Verificação: O status do pedido deve ser 'cancelled'
        expect(order.status).toBe("cancelled");
    });

    // Teste para o cenário de falha do método cancel()
    test("deve gerar um erro se cancelar for chamado em um pedido concluído", () => {
        // Preparação: Cria um pedido, paga e complete para que ele esteja no status 'completed'
        const order = new Order(1, [new Item(1, "Item", 10)]);
        order.pay();
        order.complete();

        // Verificação
        expect(() => order.cancel()).toThrow("Completed order cannot be cancelled");
    });
});

