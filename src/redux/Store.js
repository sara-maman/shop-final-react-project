import {createStore, combineReducers} from "redux"
import { productsReducer } from "./productsSlice"

const rootReducer = combineReducers({
    products: productsReducer
})

export const store = createStore(rootReducer)