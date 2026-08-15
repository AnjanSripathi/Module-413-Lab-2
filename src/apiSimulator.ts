export class NetworkError extends Error {
    constructor(message: string){
        super(message);
        this.name = "NetworkError";
    }
}
export class DataError extends Error {
    constructor(message: string){
        super(message);
        this.name = "DataError";
    }
}
export const fetchProductCatalog = (): Promise<{ id: number; name: string; price: number }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        const catalog = [
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Headphones", price: 200 },
        ];
        const invalidProduct = catalog.some(product =>
            product.id === undefined || product.name === undefined || product.price === undefined
        );
        if(invalidProduct){
            reject(new DataError("Product data is missing required fields"));
        }
        else{
            resolve(catalog);
        }
    } 
        else {
        reject(new NetworkError("Failed to fetch product catalog"));
        }
    }, 1000);
    });
};

export const fetchProductReviews = (id: number): Promise<{ productId: number, review: string }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (id === 1) {
        resolve([
            { productId : 1, review:"Good tradeoff between price & features" }
        ]);
        }
        else if (id === 2) {
            resolve([{ productId : 2, review:"Noise cancellation is ultimate" }
            ]);
        } 
        else {
        reject(new NetworkError(`Failed to fetch reviews for productId: ${id}`));
        }
    }, 1500);
    });
};

export const fetchSalesReport = (): Promise<{ totalSales: number; unitsSold: number; averagePrice: number }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { totalSales: 200, unitsSold: 10, averagePrice: 20 },
            { totalSales: 800, unitsSold: 20, averagePrice: 40 },
        ]);
        } else {
        reject(new NetworkError("Failed to fetch sales report"));
        }
    }, 1000);
    });
};



