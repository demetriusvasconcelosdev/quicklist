# Lista de compras

Add groceries, mark purchases and remove saved items.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

Items are stored in localStorage on this device.

## Project structure

The shopping service accepts a load/save adapter. The domain functions return new lists and app.js binds the browser events.

## Verification

Run `node --test tests/*.test.mjs`.

<!-- fluxo -->
## Fluxo da aplicação

Adicione café e frutas. Ao marcar o café, o contador passa de zero para uma compra em dois itens.

**1. Lista vazia**

![Lista vazia](docs/fluxo/1.png)

**2. Dois itens pendentes**

![Dois itens pendentes](docs/fluxo/2.png)

**3. Uma compra concluída**

![Uma compra concluída](docs/fluxo/3.png)
<!-- /fluxo -->
