// Função que simula login
function fazerLogin() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("✅ Login realizado com sucesso.");
      resolve("Usuário autenticado");
    }, 1000);
  });
}

// Função que simula adicionar produto ao carrinho
function adicionarProdutoCarrinho() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("🛒 Produto adicionado ao carrinho.");
      resolve("Carrinho atualizado");
    }, 1000);
  });
}

// Função que simula o fechamento da compra
function fecharCompra() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("💳 Compra finalizada com sucesso.");
      resolve("Pedido confirmado");
    }, 1000);
  });
}

// Função assíncrona que executa as etapas em sequência
async function processarCompra() {
  try {
    const login = await fazerLogin();
    const carrinho = await adicionarProdutoCarrinho();
    const compra = await fecharCompra();

    console.log("🎉 Processo concluído:", { login, carrinho, compra });
  } catch (erro) {
    console.error("❌ Erro no processo de compra:", erro);
  }
}

// Executa o processo
processarCompra();