const menu = ["espresso", "cappuccino", "latte", "americano"];

const recibirPedido = (producto) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu.includes(producto)) {
        resolve(`Pedido recibido: ${producto}`);
      } else {
        reject(`No tenemos ${producto} en el menú`);
      }
    }, 3000);
  });
};

const prepararCafe = (mensajePrevio) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = mensajePrevio.replace("Pedido recibido: ", "");

      if (Math.random() < 0.2) {
        reject("La máquina está rota, no se pudo preparar el café");
      } else {
        resolve(`Café listo: ${producto}`);
      }
    }, 3000);
  });
};

const procesarPedido = async (producto) => {
  try {
    const resultado1 = await recibirPedido(producto);
    const resultado2 = await prepararCafe(resultado1);
    console.log(`Entregado: ${resultado2}`);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};

// Pruebas
console.log("Iniciando pedidos...\n");

procesarPedido("latte");
procesarPedido("frappuccino");
