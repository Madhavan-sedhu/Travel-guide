import {
  NavLink,
  redirect,
  useFetcher,
  useLoaderData,
  useNavigate,
  useParams,
} from "react-router-dom";
import { addUser, getUser, updateUser } from "../api/api";

// LOADER: get the current values to fill the form
export async function editUserLoader({ params }) {
  const user = await getUser(params.id);
  if (!user) throw new Response("User not found", { status: 404 });
  return user;
}

export async function saveUserAction({ request, params }) {
  const formData = await request.formData();
  const user = {
    name: formData.get("name"),
    role: formData.get("role"),
    experience: formData.get("experience"),
  };

  params.id ? updateUser(params.id, user) : addUser(user);

  return redirect("/users");
}

function AddUserPage() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const { id } = useParams();
  const user = useLoaderData();
  const isEditing = Boolean(id);
  const saving = navigate.state === "submitting";

  return (
    <section className="form-page">
      <div className="eyebrow">TEAM DIRECTORY</div>
      <h1>{isEditing ? "Edit user" : "Add a user"}</h1>
      <p className="form-intro">
        {isEditing
          ? "Update this team member's details."
          : "Add a new member to your team."}
      </p>

      <fetcher.Form className="user-form" method="post">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="e.g. Alex Morgan"
          autoComplete="name"
          defaultValue={user?.name ?? ""}
          required
        />

        <label htmlFor="role">Role</label>
        <input
          id="role"
          name="role"
          type="text"
          placeholder="e.g. Product Designer"
          defaultValue={user?.role ?? ""}
          required
        />

        <label htmlFor="experience">Experience</label>
        <div className="experience-input">
          <input
            id="experience"
            name="experience"
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 3"
            defaultValue={user?.experience ?? ""}
            required
          />
          <span>years</span>
        </div>

        <div className="form-actions">
          <NavLink className="secondary-button" to="/users">
            Cancel
          </NavLink>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : isEditing ? "Save changes" : "Add user"}
          </button>
        </div>
      </fetcher.Form>
    </section>
  );
}

export default AddUserPage;
