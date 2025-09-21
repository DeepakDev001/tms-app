import { Route } from "react-router"
import { all_routes } from "./all_routers"
import AdminDashboard from "../dashboard/AdminDashboard"
import Tasks from "../task/Tasks"
import User from "../user/User"
import TaskDetails from "../task/TaskDetails"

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

]