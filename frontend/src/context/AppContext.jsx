import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

//a context shares data (state, variables, functions) across components without passing props manually at every level.
// This is a global store for certain values that can be accessed by any component in the app.
export const AppContext = createContext() 
const AppContextProvider = (props) => {

    const currencySymbol = '$'
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [doctors, setDoctors] = useState([])

    const value = {
        // Define any state or functions you want to provide to the context
        doctors, // value we want shared across components
        currencySymbol // shared currency symbol
    }

    const getDoctorsData = async () => {
        
        try {
            const {data} = await axios.get(backendUrl + '/api/doctor/list')

            if (data.success) {
                setDoctors(data.doctors)
                
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
        
    }

    // This function is called whenever we load the webpage
    useEffect(()=> {
        getDoctorsData()
    }, [])

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider;