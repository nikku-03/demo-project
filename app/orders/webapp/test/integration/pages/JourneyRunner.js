sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/test/orders/test/integration/pages/ordersList",
	"com/test/orders/test/integration/pages/ordersObjectPage",
	"com/test/orders/test/integration/pages/productsObjectPage"
], function (JourneyRunner, ordersList, ordersObjectPage, productsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/test/orders') + '/test/flp.html#app-preview',
        pages: {
			onTheordersList: ordersList,
			onTheordersObjectPage: ordersObjectPage,
			onTheproductsObjectPage: productsObjectPage
        },
        async: true
    });

    return runner;
});

