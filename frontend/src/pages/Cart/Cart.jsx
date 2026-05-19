import React, { useCallback, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectCartItems } from '../../components/Store/Features/cart'
import { NumberInput } from '../../components/NumberInput';
import { MdDelete } from "react-icons/md";
import Modal from 'react-modal';
import { delteItemFromCartAction, updateItemToCartAction } from '../../components/Store/Actions/cartActions';
import { customStyles } from '../../style/Model';
import { Link, useNavigate } from 'react-router-dom';
import { isTokenValid } from '../../utils/jwt-helper';

const headers = [
    "Product Details", "Price", "Quantity", "Shipping", "SubTotal", "Action"
];

const Cart = () => {
    const cartItems = useSelector(selectCartItems);
    const dispatch = useDispatch();
    const [modalIsOpen, setModalIsOpen] = React.useState(false);
    const [deleteItem, setDeleteItem] = useState({});
    const navigate = useNavigate();

    const onChangeQuantity = useCallback((value, productId, variantId) => {

        console.log("Received ", value);

        dispatch(updateItemToCartAction({
            productId: productId,
            variant_id: variantId,
            quantity: value
        }))


    }, [dispatch]);

    const onDeleteProduct = useCallback((productId, variantId) => {
        setModalIsOpen(true);
        setDeleteItem({
            productId: productId,
            variantId: variantId
        })
    }, []);

    const onCloseModal = useCallback(() => {
        setDeleteItem({});
        setModalIsOpen(false);
    }, []);

    const onDeleteItem = useCallback(() => {
        dispatch(delteItemFromCartAction(deleteItem));
        setModalIsOpen(false);
    }, [deleteItem, dispatch]);

    const subTotal = useMemo(() => {
        let value = 0;
        cartItems?.forEach(element => {
            value += element?.subTotal
        });
        return value?.toFixed(2);
    }, [cartItems]);


    const isLoggedIn = useMemo(() => {
        return isTokenValid();
    }, [])
    console.log("isLoggedIn ", isLoggedIn, isTokenValid());

    return (
        <>

            <div className='p-4 w-full overflow-x-auto'>
                {cartItems?.length > 0 &&
                    <>
                        <p className="text-xl text-black p-4">Shipping Bag</p>
                        <table className="min-w-full border text-sm ">
                            <thead className=' text-sm bg-black text-white uppercase'>
                                <tr>
                                    {headers?.map(header => {
                                        return (
                                            <th scope='col' className="px-6 py-3">{header}</th>
                                        )
                                    })}
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    cartItems?.map((item, index) => {
                                        return (
                                            <tr className='p-4  bg-white border-b'>
                                                <td>
                                                    <div className="flex p-4 ">

                                                        <img src={item?.thumbnail} alt={'product-' + index} className='w-30
                                            h-30 object-cover' />
                                                        <div className="flex flex-col text-sm px-2 text-gray-600">
                                                            <p>{item?.name || "Name"}</p>
                                                            <p>{item?.variant?.size}</p>
                                                            <p>{item?.variant?.color}</p>

                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <p className='text-center text-sm text-gray-600'>₹{item?.price}</p>
                                                </td>

                                                <td>
                                                    <NumberInput max={2} quantity={item?.quantity} onChangeQuantity={(value) => onChangeQuantity(value, item?.productId, item?.variant?.id)} />
                                                </td>

                                                <td>
                                                    <p className='text-center text-sm text-gray-600'>FREE</p>
                                                </td>

                                                <td>
                                                    <p className='text-center text-sm text-gray-600'>₹{item?.subTotal}</p>
                                                </td>

                                                <td>
                                                    <button className='flex justify-center items-center w-full ' onClick={() => onDeleteProduct(item?.productId, item?.variant?.id)}><MdDelete className='cursor-pointer' /></button>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>

                        <div className='flex justify-between bg-gray-200 p-8'>
                            <div>
                                <p className='text-lg font-bold'>Discount Coupon</p>
                                <p className='text-sm text-gray-600 '>Enter  your coupon code</p>
                                <form>
                                    <input type='text' className='w-37.5 h-12 mt-2 border-gray-500 p-2 hover:inline-none' placeholder='Enter code' />
                                    <button className='w-20 h-12 bg-black text-white'>Apply</button>
                                </form>
                            </div>

                            <div className='mr-20 pr-8'>
                                <div className='flex gap-8 text-lg'><p className='w-30'>SubTotal</p> <p>₹{subTotal}</p></div>
                                <div className='flex gap-8 text-lg mt-2'><p className='w-30'>Shipping</p> <p>₹{0}</p></div>
                                <div className='flex gap-8 text-lg mt-2 font-bold'><p className='w-30'>Grand Total</p> <p>₹{subTotal}</p></div>
                                <hr className='h-1 bg-slate-400 mt-2'></hr>

                                {
                                    isLoggedIn && <button className='w-full items-center h-12 bg-black border rounded-lg mt-2 text-white hover:bg-gray-800' onClick={() => navigate("/checkout")}>Checkout</button>
                                    // 
                                }
                                {
                                    !isLoggedIn && <div className='p-4'><Link to={"/v1/login"} className='w-full p-2 items-center h-12 bg-black border rounded-lg mt-2 text-white hover:bg-gray-800'>Login to Checkout</Link></div>
                                }

                            </div>
                        </div>
                    </>}
                {
                    
                    !cartItems?.length &&
                    <div className='w-full items-center text-center'>
                        <div className='flex justify-center'><img  className='w-[240px] h-[240px ' alt='empty-cart' /></div>
                        <p className='text-3xl font-bold'>Your cart is empty</p>
                        <div className='p-4'><Link to={"/"} className='w-full p-2 items-center h-[48px] bg-black border rounded-lg mt-2 text-white hover:bg-gray-800'>Continue Shopping</Link></div>
                    </div>
                }
            </div>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={onCloseModal}
                style={customStyles}
                contentLabel="Remove Item"
            >
                <p>Are you sure you want to remove this item ?</p>
                <div className='flex justify-between p-4'>
                    <button className='h-12' onClick={onCloseModal}>Cancel</button>
                    <button className='bg-black text-white w-20 h-12 border rounded-lg' onClick={onDeleteItem}>Remove</button>
                </div>
            </Modal>
        </>
    )
}

export default Cart