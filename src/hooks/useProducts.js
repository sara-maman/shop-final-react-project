import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {actionCreators} from "../redux/productsSlice";

export function useProducts() {

    const dispatch = useDispatch();

    useEffect(() => {

        async function getProducts() {

            dispatch(actionCreators.setLoading(true));
            dispatch(actionCreators.setError(null));

            try {
                const response = await fetch(
                    "https://dummyjson.com/products?limit=0",
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                dispatch(actionCreators.setProducts(data.products));
            }
            catch (error) {
                dispatch(actionCreators.setError(error.message));
            }
            finally {
                dispatch(actionCreators.setLoading(false));
            }
        }
        
        getProducts();

    }, [dispatch]);
}