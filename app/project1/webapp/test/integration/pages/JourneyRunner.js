sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/PurchaseOrderServiceList",
	"project1/test/integration/pages/PurchaseOrderServiceObjectPage",
	"project1/test/integration/pages/PurcaseItemsServiceObjectPage"
], function (JourneyRunner, PurchaseOrderServiceList, PurchaseOrderServiceObjectPage, PurcaseItemsServiceObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onThePurchaseOrderServiceList: PurchaseOrderServiceList,
			onThePurchaseOrderServiceObjectPage: PurchaseOrderServiceObjectPage,
			onThePurcaseItemsServiceObjectPage: PurcaseItemsServiceObjectPage
        },
        async: true
    });

    return runner;
});

