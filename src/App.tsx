
import { NavLink, Outlet } from "react-router-dom";
import "./App.css";

function App() {


  // const addUser = (user) => {
  //   setUsers((currentUsers) => [...currentUsers, user]);
  // };

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="PeopleDesk home">
          <span className="brand-mark">P</span>
          <span>PeopleDesk</span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Users
          </NavLink>
          <NavLink to="/users/new" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Add Users
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Outlet/>
      </main>
    </div>
  );
}







export default App;
