import { combineReducers, configureStore } from "@reduxjs/toolkit";
import productReducer from './Features/Product'
import cartReducer from './Features/cart'
import categoryReducer from './Features/Category'
import  commonReducer from './Features/Common'
import  userReducer  from './Features/User';


const rootReducer = combineReducers({
    productState: productReducer,
    cartState: cartReducer,
    categoryState: categoryReducer,
    commonState: commonReducer,
    userState: userReducer,
    
})

const store = configureStore({
    reducer : rootReducer
})

export default store;