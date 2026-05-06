//now i create a context for the user 
//each component should get the user info so instead of passing result as we did from /routes we will create a context so every component can use it

import { createContext } from "react";


export const userDetailContext=createContext();