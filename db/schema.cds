namespace demo;
entity orders{
    Key ID : Integer;
    NAME : String;
    PRICE : Decimal(9,2);

    products: Association to many products on products.ProductID = ID;

}

entity products{
    
    key OrderID:   Integer;
    OrderDate: Date;
    ProductID: Integer;
    Quantity: Integer;
    TotalAmount: Decimal(9,2);


}