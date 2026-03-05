import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Card, Button, Input } from '../components/UI';
import { ShoppingCart, Search, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS_PER_PAGE = 8;

const Products = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [displayProducts, setDisplayProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const observer = useRef();
    const { addToCart } = useCart();

    // Fetch products on mount
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await axios.get('https://fakestoreapi.com/products');
                setAllProducts(response.data);
                setDisplayProducts(response.data.slice(0, ITEMS_PER_PAGE));
                setError(null);
            } catch (err) {
                setError('Failed to fetch products. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Handle Infinite Scroll Intersection Observer
    const lastProductElementRef = useCallback(node => {
        if (loading || loadingMore) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore && !searchQuery) {
                loadMoreItems();
            }
        });

        if (node) observer.current.observe(node);
    }, [loading, loadingMore, hasMore, searchQuery]);

    const loadMoreItems = () => {
        setLoadingMore(true);
        // Simulate a slight delay for better UX demonstration
        setTimeout(() => {
            const nextBatchStart = page * ITEMS_PER_PAGE;
            const nextBatchEnd = nextBatchStart + ITEMS_PER_PAGE;
            const nextProducts = allProducts.slice(nextBatchStart, nextBatchEnd);

            if (nextProducts.length > 0) {
                setDisplayProducts(prev => [...prev, ...nextProducts]);
                setPage(prev => prev + 1);
            }

            if (nextBatchEnd >= allProducts.length) {
                setHasMore(false);
            }
            setLoadingMore(false);
        }, 800);
    };

    // Filter products based on search
    const filteredProducts = searchQuery
        ? allProducts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
        : displayProducts;

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
                <p className="text-gray-600 dark:text-gray-400 font-medium">Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Something went wrong</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-md">{error}</p>
                <Button onClick={() => window.location.reload()} className="mt-6">
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">All Products</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {searchQuery ? `Found ${filteredProducts.length} items` : 'Discover our premium collection'}
                    </p>
                </div>
                <div className="relative w-full md:w-72">
                    <Input
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
            </div>

            {filteredProducts.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center"
                >
                    <p className="text-gray-500 dark:text-gray-400">No products found matching your search.</p>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode='popLayout'>
                        {filteredProducts.map((product, index) => {
                            const isLastItem = index === filteredProducts.length - 1;
                            return (
                                <motion.div
                                    key={product.id}
                                    ref={isLastItem ? lastProductElementRef : null}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: (index % 4) * 0.05 }}
                                >
                                    <Card className="flex flex-col group h-full">
                                        <div className="relative pt-[100%] bg-white dark:bg-gray-100 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="absolute inset-0 w-full h-full object-contain p-6 mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                                            />
                                            <div className="absolute top-2 right-2">
                                                <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-sm px-2 py-1 rounded text-xs font-bold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
                                                    {product.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-4 flex flex-col flex-grow">
                                            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 min-h-[40px]">
                                                {product.title}
                                            </h3>
                                            <div className="mt-4 flex items-center justify-between mt-auto">
                                                <span className="text-xl font-bold text-gray-900 dark:text-gray-100">${product.price.toFixed(2)}</span>
                                                <Button size="sm" onClick={() => addToCart(product)}>
                                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                                    Add
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}

            {/* Infinite Scroll Loader */}
            {loadingMore && (
                <div className="flex justify-center p-8">
                    <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
                </div>
            )}

            {!hasMore && !searchQuery && filteredProducts.length > 0 && (
                <div className="text-center p-8 text-gray-500 dark:text-gray-400 text-sm">
                    You've reached the end of the collection.
                </div>
            )}
        </div>
    );
};

export default Products;
