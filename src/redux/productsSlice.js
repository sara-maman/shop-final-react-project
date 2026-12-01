const initialState = {
    products: [],
    cart: [],
    numOfItemsInCart: 0,
    totalToPay: 0,
    wishlist: [],
    loading: false,
    error: null,
    searchQuery: "",
    sendDetails:{
            "name": null,
            "phone": null,
            "email": null,
            "city": null,
            "street": null,
            "apartment": null,
            "code": null
        },
    paymentDetails:{
        "name":null,
        "numCard":null,
        "validity":null,
        "cvv":null
    }
};


export const actionTypes = {
    SET_PRODUCTS: "SET_PRODUCTS",
    SET_LOADING: "SET_LOADING",
    SET_ERROR: "SET_ERROR",
    SET_SEARCH_QUERY: "SET_SEARCH_QUERY",
    ADD_TO_CART: "ADD_TO_CART",
    REMOVE_FROM_CART: "REMOVE_FROM_CART",
    SET_WISHLIST: "SET_WISHLIST",
    UPDATE_CART_QUANTITY: "UPDATE_CART_QUANTITY",
    SET_TOTAL_TO_PAY: "SET_TOTAL_TO_PAY",
    SET_SEND_DETAILS: "SET_SEND_DETAILS",
    CLEAR_CART: "CLEAR_CART"
};

export const actionCreators = {
    setProducts: (products) => ({
        type: actionTypes.SET_PRODUCTS,
        payload: products
    }),
    setLoading: (loading) => ({
        type: actionTypes.SET_LOADING,
        payload: loading
    }),
    setError: (error) => ({
        type: actionTypes.SET_ERROR,
        payload: error
    }),
    setSearchQuery: (searchQuery) => ({
        type: actionTypes.SET_SEARCH_QUERY,
        payload: searchQuery
    }),
    addToCart: (product, quantity) => ({
        type: actionTypes.ADD_TO_CART,
        payload: { ...product, quantity }
    }),
    removeFromCart: (productId) => ({
        type: actionTypes.REMOVE_FROM_CART,
        payload: productId
    }),
    setWishlist: (product) => ({
        type: actionTypes.SET_WISHLIST,
        payload: { ...product, isWished: !product.isWished }
    }),
    updateCartQuantity: (productId, quantity) => ({
        type: actionTypes.UPDATE_CART_QUANTITY,
        payload: { productId, quantity }
    }),
    setTotalToPay: (total) => ({
        type: actionTypes.SET_TOTAL_TO_PAY,
        payload: total
    }),
    setSendDetails:(details) => ({
        type:actionTypes.SET_SEND_DETAILS,
        payload:details
    }),
    clearCart: () => ({ 
        type: actionTypes.CLEAR_CART 
    })
};

export function productsReducer(state = initialState, action) {
    switch (action.type) {
        case actionTypes.SET_PRODUCTS:
            return {
                ...state,
                products: action.payload.map(product => ({
                    ...product,
                    isWished: false
                }))
            };

        case actionTypes.SET_LOADING:
            return {
                ...state,
                loading: action.payload
            };

        case actionTypes.SET_ERROR:
            return {
                ...state,
                error: action.payload
            };

        case actionTypes.SET_SEARCH_QUERY:
            return {
                ...state,
                searchQuery: action.payload
            };
        case actionTypes.ADD_TO_CART:
            let existingItem = state.cart.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity = parseInt(existingItem.quantity) + parseInt(action.payload.quantity) > existingItem.stock ?
                    existingItem.stock : parseInt(action.payload.quantity)+parseInt(existingItem.quantity);
                return {
                    ...state,
                    cart: [...state.cart]
                }
            }
            else {
                return {
                    ...state,
                    cart: [...state.cart, action.payload],
                    numOfItemsInCart: state.numOfItemsInCart + 1
                }
            }
        case actionTypes.REMOVE_FROM_CART:
            // let itemToRemove = state.cart.find(item => item.id === action.payload);
            return {
                ...state,
                cart: state.cart.filter(item => item.id !== action.payload),
                numOfItemsInCart: state.numOfItemsInCart - 1
            };
        case actionTypes.SET_WISHLIST: {
            const updatedProducts = state.products.map(product =>
                product.id === action.payload.id
                    ? action.payload
                    : product
            );

            const updatedWishlist = action.payload.isWished
                ? [...state.wishlist, action.payload]
                : state.wishlist.filter(
                    item => item.id !== action.payload.id
                );

            return {
                ...state,
                products: updatedProducts,
                wishlist: updatedWishlist
            };
        }
        case actionTypes.UPDATE_CART_QUANTITY:
            return {
                ...state,
                cart: state.cart.map(item =>
                    item.id === action.payload.productId
                        ? { ...item, quantity: Number(action.payload.quantity) }
                        : item
                )
            };
        case actionTypes.SET_TOTAL_TO_PAY:
            return{
                ...state,
                totalToPay: action.payload
            }
        case actionTypes.SET_SEND_DETAILS:
            return{
                ...state,
                sendDetails: action.payload
            }
        case actionTypes.CLEAR_CART:
            return {
                ...state,
                cart: [],
                numOfItemsInCart: 0
            }
        default:
            return state;
    }
}
