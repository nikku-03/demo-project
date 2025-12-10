sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.test.orders',
            componentId: 'productsObjectPage',
            contextPath: '/orders/products'
        },
        CustomPageDefinitions
    );
});