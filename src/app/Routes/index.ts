import { Router } from "express";
import { userRoutes } from "../modules/user/user.route";
import { AuthRouts } from "../modules/auth/auth.router";


const router = Router()

const moduleRoutes = [
    {
        path : "/user",
        router : userRoutes 
    },
    {
        path : "/auth",
        router : AuthRouts
    } 
]

moduleRoutes.forEach((route) => {
    router.use(route.path , route.router ) 
    
});



export default router