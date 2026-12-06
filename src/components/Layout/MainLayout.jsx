import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./MainLayout.scss";

const MainLayout = () => {
    return (
        <div className="layout">
            <Sidebar />
            <main className="layout__content">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
