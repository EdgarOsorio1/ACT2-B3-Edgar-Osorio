# ACT2-B3-Edgar-Osorio
Para esta actividad se crearon tres funciones en TypeScript: una para calcular el subtotal sumando los precios de un carrito, otra para calcular el IVA a partir del subtotal y una tasa de impuesto, y otra para calcular el total sumando el subtotal más el IVA.

El código se organizó en dos archivos. En calculos.ts están las tres funciones de cálculo, cada una documentada con comentarios que explican qué hace, qué recibe y qué devuelve. En index.ts se importan esas funciones y se usan con datos de ejemplo para simular compras reales.

Se probaron tres casos: un carrito con varios productos, un carrito con un solo producto, y un carrito vacío. En los tres casos los resultados de subtotal, IVA y total fueron correctos y coherentes con los valores esperados.

Separar el cálculo del uso de las funciones hace el código más ordenado y fácil de mantener, ya que si se necesita cambiar algo del cálculo solo se modifica calculos.ts sin afectar el resto del programa.
