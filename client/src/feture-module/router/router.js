import React from "react";
import { Route, Routes } from "react-router";
import Login from "../user/Login";
import Feature from "../Feature";
import { PublicRoutes } from "./router.link";
import Regration from "../user/Regration";

const AllRoutes = () => {

    //========== JSX Retrun
    return (
        <React.Fragment>
            <div>
                <Routes>
                    <Route path="/" element={ <Login /> } />
                      <Route path="/register" element={ <Regration /> } />
                    <Route element={ <Feature /> }>
                        {
                            PublicRoutes.map( ( route, idx ) => (
                                <Route path={ route.path } element={ route.element } key={ idx } />
                            ) )
                        }
                    </Route>
                </Routes>
            </div>
        </React.Fragment>
    )
}

export default AllRoutes;