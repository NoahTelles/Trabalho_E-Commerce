const produtos = [
    { id: 1, nome: "The Croocked Man", preco: 6.49, imagem: "img/croocked.jpg" },
    { id: 2, nome: "Cuphead", preco: 36.99, imagem: "img/cup.jpg" },
    { id: 3, nome: "Papers, Please!", preco: 32.99, imagem: "img/papers.jpg" },
    { id: 4, nome: "Stardew Valley", preco: 24.99, imagem: "img/stardew.jpg" },
    { id: 5, nome: "Omori", preco: 37.99, imagem: "img/omori.jpg" },
    { id: 6, nome: "Hollow Knight", preco: 46.99, imagem: "img/hollow.jpg" },
    { id: 7, nome: "Kindergarden", preco: 16.99, imagem: "img/kinder.jpg" },
    { id: 8, nome: "Kindergarden 2", preco: 46.99, imagem: "img/kinder2.jpg" },
    { id: 9, nome: "ENA: Dream BBQ!", preco: 0, imagem: "img/ena.jpg" },
    { id: 10, nome: "undertale", preco: 19.99, imagem: "img/under.jpg" },
    { id: 11, nome: "DELTARUNE", preco: 73.99, imagem: "img/delta.jpg" },
    { id: 12, nome: "Enigma do Medo", preco: 65.00, imagem: "img/enigma.jpg" },
];

function renderizarProdutos() {
    const container = document.getElementById("lista-produtos");
    produtos.forEach(produto => {
        const col = document. createElement("div");
        col.className = "col-md-4";
        col.innerHTML = `
            <div class="card mb-4">
                <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
                <div class="card-body">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-text">R$ ${produto.preco}</p>
                <button class="btn btn-primary" onclick="adicionarCarrinho(${produto.id})">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
    container. appendChild(col);
    });
}
function adicionarCarrinho(id) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(produtos.find(p => p.id === id));
    localStorage.setItem("carrinho", JSON.stringify(carrinho) );
    alert("Adicionado ao carrinho!");
}    
renderizarProdutos ();