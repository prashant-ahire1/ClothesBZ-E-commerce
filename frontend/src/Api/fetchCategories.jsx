import axios from "axios";
import { API_URLS, BASE_URL } from "./constant"

export const fetchCategories = async() => {
    const url = BASE_URL + API_URLS.GET_CATEGORIES;



    try{
        const result  = await axios.get(url);
        return result?.data;
    }
    catch(e){
        console.log(e);
    }



}