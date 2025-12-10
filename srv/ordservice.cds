using demo from '../db/schema';
service ordservice{
    entity orders as projection on demo.orders;
    entity products as projection on demo.products;
        // ID,
        // NAME,
        // PRICE
//     };
 }