import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import ProductList from '../pages/ProductList'
import Main from '../components/layout/Main'
import ProductDetails from '../pages/ProductDetails'
import { loadProductBySlug } from '../routes/product'
import AuthWrapper from '../components/layout/AuthWrapper'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Cart from '../pages/Cart/Cart'
import Account from '../pages/Account/Account'
import ProtectedRoute from '../components/ProtectedRoutes/protectedRoute'
import Checkout from '../pages/Checkout/Checkout'
import Payment from '../pages/PaymentPage/Payment'
import ConfirmPayment from '../pages/PaymentPage/ConfirmPayment'
import OrderConfirmed from '../pages/OrderConfirm/OrderConfirmed'
import Profile from '../pages/Account/Profile'
import Orders from '../pages/Account/Orders'
import Settings from '../pages/Account/Settings'
import AdminPanel from '../pages/Admin/AdminPanel'
import ContactPage from '../components/ContactPage'

const router = createBrowserRouter([
    {
        path: "/",
        element: <Main />,
        children: [
            {
                path: "/",
                element: <App />
            },
            {
                path: "/women",
                element: <ProductList categoryType={'WOMEN'} />,
            },
            {
                path: "/men",
                element: <ProductList categoryType={'MEN'} />,
            },
            {
                path: "/kids",
                element: <ProductList categoryType={'KIDS'} />,
            },
            {
                path: "/contact-page",
                element: <ContactPage />
            },
            {
                path: "/product/:slug",
                loader: loadProductBySlug,
                element: <ProductDetails />
            },
            {
                path: "/cart-items",
                element: <Cart />
            },
            {
                path: "/account-details",
                element: <ProtectedRoute><Account /></ProtectedRoute>,
                children: [
                    
                    {
                        path: 'profile',
                        element: <ProtectedRoute><Profile /></ProtectedRoute>
                    },
                    {
                        path: 'orders',
                        element: <ProtectedRoute><Orders /></ProtectedRoute>
                    },
                    {
                        path: 'settings',
                        element: <ProtectedRoute><Settings /></ProtectedRoute>
                    }
                ]
            },
            {
                path: "/checkout",
                element: <Checkout />
            },
            {
                path: '/orderConfirmed',
                element: <OrderConfirmed />
            }


        ]
    },
    {
        path: "/v1/",
        element: <AuthWrapper />,
        children: [
            {
                path: "login",
                element: <Login />

            },
            {
                path: "register",
                element: <Register />
            }
        ]
    },
    {
        path:"/confirmPayment",
        element:<ConfirmPayment />
    },
    {
        path: '/admin/*',
        element: <ProtectedRoute> <AdminPanel /> </ProtectedRoute>
    }

]);

export default router