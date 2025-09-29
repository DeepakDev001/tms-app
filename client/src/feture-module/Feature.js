import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "../style/Feature.css";
import { useSelector } from "react-redux";
import { FaArrowLeft, FaArrowRight, FaTachometerAlt, FaTasks, FaUser } from "react-icons/fa";
import { all_routes } from "./router/all_routers";

const Feature = () => {
  const route = all_routes;
  const [ sidebarOpen, setSidebarOpen ] = useState( true );
  const navigate = useNavigate();

  const { user } = useSelector( ( state ) => state.userModule.auth );

  const handleLogout = () => {
    localStorage.removeItem( "token" );
    navigate( "/" );
  };
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/index" },
    { name: "Tasks", icon: <FaTasks />, path: "/tasks" },
    { name: "Product", icon: <FaTasks />, path: route.product },
    { name: "Users", icon: <FaUser />, path: "/users" },
  ]

  return (
    <div className={ `app-container ${ sidebarOpen ? "" : "sidebar-closed" }` }>
      {/*=========== Sidebar ============*/ }
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>{ sidebarOpen ? "TMS App" : "TMS" }</h3>
          <button
            className="toggle-btn"
            onClick={ () => setSidebarOpen( !sidebarOpen ) }
          >
            { sidebarOpen ? <FaArrowLeft color="#fff" /> : <FaArrowRight color="#fff" /> }
          </button>
        </div>
        <nav>
          <ul>
            { menuItems.map( ( item, idx ) => (
              <li key={ idx }>
                <Link to={ item.path }>
                  <span className="menu-icon">{ item.icon }</span>
                  { sidebarOpen && <span className="menu-text">{ item.name }</span> }
                </Link>
              </li>
            ) ) }
          </ul>
        </nav>
      </aside>

      {/*======= Main content ==============*/ }
      <div className="main-content">
        {/*========= Header ===============*/ }
        <header className="header">
          <div className="header-left">
            <h2>Welcome to TMS</h2>
          </div>
          <div className="header-right">
            { user && (
              <div className="user-info">
                <div className="avatar">{ user.name.charAt( 0 ) }</div>
                <div className="user-details">
                  <div className="user-name">{ user.name }</div>
                  <div className="user-role">{ user.role }</div>
                </div>
                <button className="logout-btn" onClick={ handleLogout }>
                  Logout
                </button>
              </div>
            ) }
          </div>
        </header>

        {/*========= Render child routes ========*/ }
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Feature;
