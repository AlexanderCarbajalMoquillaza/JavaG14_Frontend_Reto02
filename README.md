# Reto 2 - Cafetería (Promesas y async/await)

Solución al Reto 2 de JavaScript.

## Archivos
- `index.js`: Contiene la lógica del sistema de pedidos de la cafetería.

## Cómo ejecutar

Tener instalado Node.js, abre una terminal en esta carpeta y ejecuta:

```bash
node index.js
```

## Resumen
El código implementa el flujo solicitado:
- `recibirPedido`: Retorna una Promesa que simula la recepción del pedido con 3 segundos de espera. Comprueba si el pedido está en el menú.
- `prepararCafe`: Retorna otra Promesa que simula la preparación (otros 3 segundos) y tiene un 20% de probabilidad de fallar por un daño aleatorio en la máquina.
- `procesarPedido`: Función asíncrona que orquesta el flujo completo usando `async/await` y captura los errores con `try/catch`. Al final del script se incluyen un par de pruebas para comprobar el funcionamiento.
