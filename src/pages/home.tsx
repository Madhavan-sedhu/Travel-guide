import { NavLink, useLoaderData } from "react-router-dom";
import UsersList from "./userList";

function HomePage() {
  const users = useLoaderData();
  const usersCount = users.length;
  return (
    <section className="home-card">
      <div className="eyebrow">PEOPLE MANAGEMENT</div>
      <h1>Welcome to PeopleDesk</h1>
      <p>Manage your team and keep everyone&apos;s details in one place.</p>
      <div className="home-stats">
        <span className="stat-number">{usersCount}</span>
        <span className="stat-label">
          team {usersCount === 1 ? "member" : "members"}
        </span>
      </div>
      <div>
        <UsersList users={users} />
      </div>
      <NavLink className="primary-button" to="/users/new">
        Add a user
      </NavLink>
    </section>
  );
}

export default HomePage;
