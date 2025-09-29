import { Route } from "react-router"
import { all_routes } from "./all_routers"
import AdminDashboard from "../dashboard/AdminDashboard"
import Tasks from "../task/Tasks"
import User from "../user/User"
import TaskDetails from "../task/TaskDetails"
// import ProductList from "../product/ProductList"
import ProductPage from "../product/ProductPage"
import OrderSuccess from "../product/OrderSuccess"
import OrdersPage from "../order/OrdersPage"

const routes = all_routes

export const PublicRoutes = [
    {
        path: routes.adminDashboard,
        element: <AdminDashboard />,
        route: Route,
        roles: [ "Admin" ],
    },
    {
        path: routes.tasks,
        element: <Tasks />,
        route: Route,
        roles: [ "Admin", "User" ],
    },
    {
        path: routes.tasksDetails,
        element: <TaskDetails />,
        route: Route,
        roles: [ "Admin", "User" ],
    },
    {
        path: "/users",
        element: <User />,
        route: Route,
        roles: [ "Admin" ],
    },
    {
        path: routes.product,
        element: <ProductPage />,
        route: Route,
        roles: [ "Admin", "User" ],
    },
    {
        path: routes.productSuccess,
        element: <OrderSuccess />,
        route: Route,
        roles: [ "Admin", "User" ],
    },
    {
        path: routes.order,
        element: <OrdersPage />,
        route: Route,
        roles: [ "Admin", "User" ],
    },

]