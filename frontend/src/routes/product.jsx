// import content from '../data/content.json'
import { getProductsBySlug } from '../Api/fetchProducts';
import { setLoading } from '../components/Store/Features/Common';
import store from '../components/Store/Store'

export const loadProductBySlug = async ({ params }) => {
    try {
        store.dispatch(setLoading(true));
        const product = await getProductsBySlug(params?.slug);
        store.dispatch(setLoading(false));
        return { product };

    }
    catch(err){

    }
} 