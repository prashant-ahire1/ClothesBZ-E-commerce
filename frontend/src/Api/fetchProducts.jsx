import axios from "axios";
import { API_URLS, BASE_URL } from "./constant"


export const getAllProducts = async (id,typeId) => {


    let url = BASE_URL + API_URLS.GET_PRODUCTS + `?categoryId=${id}`;  

    if (typeId){
        url += `?categoryTypeId=${typeId}`;

    } 

    // console.log("categoryId:", id);
    // console.log("categoryTypeId:", typeId);

    try {
        const result = await axios.get(url);
        return result?.data;
    }
    catch (err) {
        console.log(err);
    }
}

// // export const getAllProducts = async (Id, typeId) => {

// //     const params = {};

// //     // if (id) 

// //     if(Id){
// //         params.categoryId = Id;
// //         console.log('category id missing ');
// //         console.log("id", Id);
// //     }
// //     if (typeId) params.categoryTypeId = typeId;

// //     // console.log("id:", id);
// //     // console.log("typeId:", typeId);
// //     try {
// //         const result = await axios.get(
// //             BASE_URL + API_URLS.GET_PRODUCTS ,
// //             { params }

// //         );

// //         return result?.data;


// //     } catch (err) {
// //         console.log(err);
// //     }
// // }

// // export const getProductById = async (id) => {
// //     const url = `${BASE_URL}/products/${id}`;

// //     try {
// //         const result = await axios.get(url);
// //         return result?.data;
// //     } catch (err) {
// //         console.log(err);
// //     }
// // }

// // export const productLoader = async ({ params }) => {
// //     const product = await getProductById(params.id);

// //     console.log("Loaded Product:", product);

// //     return { product };
// // }

export const getProductsBySlug = async (slug) => {
 

    const url = BASE_URL + API_URLS.GET_PRODUCTS + 
    `?slug=${slug}`;

    try {
        const result = await axios.get(url);
        return result?.data?.[0];
    } catch (err) {
        console.log(err);
    }
}





