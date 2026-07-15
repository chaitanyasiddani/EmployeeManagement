import { configureStore } from "@reduxjs/toolkit";
import EmployeeReducer from "./employeeSlice";


export const Store=configureStore({
    reducer:{
        employeeDetails:EmployeeReducer
    }
    
})

export type RootState=ReturnType<typeof Store.getState>
export type AppDispatch=typeof Store.dispatch