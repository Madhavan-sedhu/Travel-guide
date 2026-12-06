import { useState } from "react";
import { NavLink, useFetcher, useLoaderData, useRevalidator } from "react-router-dom";
import { deleteUser, getUsers } from "../api/api";

export async function userLoader() {
  return getUsers();
}

function UsersList({ users: usersProp }) {
  const loadedUsers = useLoaderData();
  const users = usersProp ?? loadedUsers;
  const revalidator = useRevalidator();
  const [actionError, setActionError] = useState("");
  const fetcher = useFetcher();
  const handleDelete = (user) => {
    if (!window.confirm(`Delete ${user.name}?`)) {
      return;
    }

    try {
      deleteUser(user.id);
      setActionError("");
      revalidator.revalidate();
    } catch (error) {
      setActionError(error.message);
    }
  };

  return (
    <section>
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR TEAM</div>
          <h1>Users</h1>
          <p>View and manage your team members.</p>
        </div>
        <NavLink className="primary-button" to="/users/new">
          + Add user
        </NavLink>
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">
            ✦
          </div>
          <h2>No users yet</h2>
          <p>Add your first team member to get started.</p>
          <NavLink className="secondary-button" to="/users/new">
            Add a user
          </NavLink>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Experience</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={`${user.name}-${index}`}>
                  <td>
                    <span className="avatar">
                      {user.name.trim().charAt(0).toUpperCase()}
                    </span>
                    {user.name}
                  </td>
                  <td>{user.role}</td>
                  <td>
                    {user.experience}{" "}
                    {user.experience === "1" ? "year" : "years"}
                  </td>
                  <td>
                    <details className="actions-menu">
                      <summary>Actions <span aria-hidden="true">⌄</span></summary>
                      <div className="actions-menu-items">
                        <NavLink to={`/user/${user.id}/edit`}>Edit</NavLink>
                        <button type="button" onClick={() => handleDelete(user)}>
                          Delete
                        </button>
                      </div>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {actionError && <p className="action-error" role="alert">{actionError}</p>}
    </section>
  );
}

export default UsersList;
