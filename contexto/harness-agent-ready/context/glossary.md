# Glossary

Code names on the left, what users see on the right. Name things the way users recognize them in copy and stories;
name them the way the domain model does in code. Replace these examples with your domain's real terms.

| Code | UI (pt-BR) | Meaning |
|---|---|---|
| `Cart` | Carrinho | Items a customer intends to order from one merchant. |
| `Merchant` | Loja | The seller. A cart belongs to exactly one. |
| `CartItem` | Item | A product plus quantity plus chosen options. |
| `Option`, `OptionGroup` | Opções | Choices attached to an item, priced in centavos. |
| `DeliveryFee` | Taxa de entrega | Fee charged for delivery. Can be zero with a voucher. |
| `ServiceFee` | Taxa de serviço | Platform fee. Shown separately from delivery. |
| `Voucher` | Cupom | Discount applied at cart or checkout level. |
| `Checkout` | Finalizar pedido | The flow that turns a cart into an order. |
| `Cents` | (never shown) | Integer centavos. Branded type in `util-money`. |
| `CartApiVersion` | (never shown) | `v1` or `v2`; read from the `apiV2Enabled` flag during migration. |
