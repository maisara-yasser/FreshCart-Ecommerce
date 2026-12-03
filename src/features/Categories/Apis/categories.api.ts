import { CategoriesResponse } from "../interfaces/categories.interface";


export async function getAllCategories():Promise<CategoriesResponse>{    
    try {
        const response = await fetch(`${process.env.PUBLIC_API}/categories`)
    if(!response.ok)
        throw new Error('Failed to fetch' + response.statusText)
    
    return response.json()

    } catch (error) {
        throw error;
    }
}
