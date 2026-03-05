import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Card, Button } from '../components/UI';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, subtotal, totalItems, clearCart } = useCart();
    const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

    const handleCheckout = () => {
        // Mocking a checkout process
        toast.loading('Processing payment...', { duration: 1500 });

        setTimeout(() => {
            clearCart();
            setIsCheckoutSuccess(true);
            toast.success('Order placed successfully!');
        }, 1500);
    };

    if (isCheckoutSuccess) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in duration-500">
                <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-full mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Order Confirmed!</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
                    Your order has been placed successfully. You will receive an email confirmation shortly.
                    Thank you for shopping with E-Dash!
                </p>
                <Link to="/products">
                    <Button>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Shopping
                    </Button>
                </Link>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="bg-indigo-50 dark:bg-indigo-900/30 p-6 rounded-full mb-6">
                    <ShoppingBag className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
                    Looks like you haven't added anything to your cart yet. Head over to the products page to find something you like.
                </p>
                <Link to="/products">
                    <Button>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Start Shopping
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Your Shopping Cart</h1>
                <p className="text-gray-600 dark:text-gray-400">You have {totalItems} items in your cart</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <Card key={item.id} className="p-4 flex items-center gap-4 md:gap-6">
                            <div className="h-24 w-24 flex-shrink-0 bg-white dark:bg-gray-100 rounded-lg p-2">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain mix-blend-multiply"
                                />
                            </div>

                            <div className="flex-grow min-w-0">
                                <h3 className="text-sm md:text-base font-semibold text-gray-900 dark:text-gray-200 truncate">{item.title}</h3>
                                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 capitalize mt-1">{item.category}</p>
                                <p className="text-indigo-600 dark:text-indigo-400 font-bold mt-2">${item.price.toFixed(2)}</p>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-4">
                                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1 px-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-8 text-center text-sm font-bold text-gray-900 dark:text-gray-100">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 px-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                    title="Remove item"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <Card className="p-6 sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Order Summary</h2>

                        <div className="space-y-4">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Shipping</span>
                                <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Tax</span>
                                <span>$0.00</span>
                            </div>

                            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between">
                                <span className="text-lg font-bold text-gray-900 dark:text-gray-100">Total</span>
                                <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">${subtotal.toFixed(2)}</span>
                            </div>

                            <Button className="w-full mt-6" size="lg" onClick={handleCheckout}>
                                Proceed to Checkout
                            </Button>

                            <Link to="/products" className="block text-center mt-4">
                                <span className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Continue Shopping</span>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Cart;
