import { NetworkError, DataError, fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator";
// Promise.all([fetchProductCatalog(), fetchProductReviews(), fetchSalesReport()])
// .then(([catalog, reviews, sales]) => {
//     console.log(catalog);
//     console.log(reviews);
//     console.log(sales);
// })

fetchProductCatalog()
.then((catalog) => {
    console.log(catalog);
    const prod_reviews = catalog.map(product => {
        return fetchProductReviews(product.id);
    });
    return Promise.all(prod_reviews); // Always return the promise; otherwise there would be no I/P for then
    //return fetchProductReviews(catalog[0].id);
})
.then((reviews) => {
    console.log(reviews)
    return fetchSalesReport();
})
.then((report) =>
console.log(report))
.catch((error) => {
    if(error instanceof NetworkError){
        console.error(error);
    }
    else if(error instanceof DataError){
        console.error(error);
    }
    else{
        console.log("Error :",error);
    }
    
})
.finally(() =>
console.log("All API calls have been attempted")
);

// function resolveAfterSeconds(t:number) {
//     const myPromise = new Promise(resolve => {
//         setTimeout(() => {
//             resolve('Done!');
//         }, t * 1000);
//     });
//     return myPromise;
// }

// async function testAwait() {
// console.log('Testing...');
// const result =  resolveAfterSeconds(2);
// console.log(result);
// }

// testAwait(); 