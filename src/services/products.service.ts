export async function getProducts() {
    try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/products");
        if (!response.ok) {
            throw new Error(response.statusText + "Error Occurred in fetching products");
        }
        const data = await response.json();
        return data
    } catch (error) {
        return error
    }
}

export async function getProductDetails(id:string) {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        if (!response.ok) {
            throw new Error(response.statusText + "Error Ocuured in fetching products");
        }
        const data = await response.json();
        return data
    } catch (error) {
        return error
    }
}