import { store } from "../app/store";
import {
  addUser as addUserAction,
  deleteUser as deleteUserAction,
  updateUser as updateUserAction,
} from "../slice";

const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms));

const getUsersFromStore = () => store.getState().userInfo.users;

export async function getUsers() {
  await wait();
  return getUsersFromStore();
}

export async function getUser(id) {
  const user = getUsersFromStore().find((item) => item.id === id);
  if (!user) {
    throw new Response("User not found", { status: 404 });
  }
  return user;
}

export function addUser(user) {
  const users = getUsersFromStore();
  const nextId = Math.max(0, ...users.map((item) => Number(item.id) || 0)) + 1;
  const newUser = { ...user, id: String(nextId) };
  store.dispatch(addUserAction(newUser));
  return newUser;
}

export function updateUser(id, updates) {
  const exists = getUsersFromStore().some((user) => user.id === id);
  if (!exists) {
    throw new Error("User no longer exists.");
  }
  store.dispatch(updateUserAction({ id, updates }));
}

export function deleteUser(id) {
  const exists = getUsersFromStore().some((user) => user.id === id);
  if (!exists) {
    throw new Error("User no longer exists.");
  }
  store.dispatch(deleteUserAction(id));
}
