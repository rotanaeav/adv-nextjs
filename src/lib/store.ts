import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './feature/counter/counterSlice'
import { cartSlice } from './feature/cart/cartSlice'
import { ecommerceApi } from './services/ecommerce'

export const makeStore = () => {
  return configureStore({
    reducer: {
      [ecommerceApi.reducerPath]:ecommerceApi.reducer,
        counter: counterSlice.reducer,
        cart: cartSlice.reducer
        
    },
    middleware:(getDefaultMiddleware)=>
      getDefaultMiddleware().concat(ecommerceApi.middleware)
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']