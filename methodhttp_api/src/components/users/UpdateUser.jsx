import { useState } from "react";
import { updateUser } from "../../api/userApi";

export default function EditUserForm({ user, onClose, onSuccess }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateUser(user.id, { name, email });
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-6 rounded-lg w-full max-w-2xl text-white"
      >
        <h2 className="text-base font-semibold mb-6">Profile</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium">Username</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-md bg-white/5 px-3 py-2 outline outline-white/10 focus:outline-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-md bg-white/5 px-3 py-2 outline outline-white/10 focus:outline-indigo-500"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-x-4">
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
