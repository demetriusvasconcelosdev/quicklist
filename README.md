# Lista de compras

Add groceries, mark purchases and remove saved items.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

Items are stored in localStorage on this device.

## Project structure

The shopping service accepts a load/save adapter. The domain functions return new lists and app.js binds the browser events.

## Verification

Run `node --test tests/*.test.mjs`.
