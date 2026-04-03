import { useEffect, useState } from "react";
import { getUsers } from "../../api/userApi";
import CreateUserForm from "./CreateUser";
import EditUserForm from "./UpdateUser";
import DeleteButton from "./DeleteUser";
import { HiPencilSquare, HiPlus } from "react-icons/hi2";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };
  
  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="bg-gray-900 py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl lg:mx-0 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Users Management
            </h2>
            <p className="mt-2 text-lg text-gray-400">
              Manage your team members and their account information.
            </p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded flex items-center gap-x-2"
          >
            <HiPlus className="size-5" />
            Create User
          </button>
        </div>

        {/* User Grid Section */}
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 border-t border-white/10 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {users.map((user) => (
            <article
              key={user.id}
              className="flex flex-col items-start justify-between bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-indigo-500/50 transition-colors"
            >
              <div className="flex items-center gap-x-4 text-xs">
                <span className="rounded-full bg-indigo-500/10 px-3 py-1.5 font-medium text-indigo-400">
                  User ID: {user.id}
                </span>
                <span className="text-gray-500">Active Account</span>
              </div>

              <div className="group relative">
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {user.name}
                </h3>
                <p className="mt-2 text-sm text-gray-400">{user.email}</p>
              </div>

              {/* Action Section */}
              <div className="relative mt-8 flex w-full items-center justify-end border-t border-white/5 pt-6">
                {/* Action Buttons Container */}
                <div className="flex gap-x-3">
                  {/* Edit Button */}
                  <button
                    onClick={() => setEditUser(user)}
                    className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-indigo-400 hover:bg-white/10 transition-all"
                    title="Edit User"
                  >
                    <HiPencilSquare className="size-5" />
                  </button>

                  {/* Delete Button */}
                  <DeleteButton id={user.id} onSuccess={loadUsers} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modals */}
      {showCreate && (
        <CreateUserForm
          onClose={() => setShowCreate(false)}
          onSuccess={loadUsers}
        />
      )}

      {editUser && (
        <EditUserForm
          user={editUser}
          onClose={() => setEditUser(null)}
          onSuccess={loadUsers}
        />
      )}
    </div>
  );
}
