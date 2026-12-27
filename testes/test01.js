const taxaDesconto = 0.1;
const carrinho = [
    { nome: "Teclado", preco: 200 },
    { nome: "Mouse", preco: 100 },
    { nome: "Monitor", preco: 550 },
];

let subtotal = 0;

for (const item of carrinho) {
    subtotal += item.preco;
};

let totalFinal = subtotal;

if (subtotal >= 250) {
    const desconto = subtotal * taxaDesconto;
    totalFinal = subtotal - desconto;
}

console.log({ subtotal, totalFinal});

carrinho.push ({ nome: "Cabo USB", preco: 25});