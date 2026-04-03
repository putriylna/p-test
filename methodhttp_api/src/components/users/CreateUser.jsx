import { useState } from "react";
import { createUser } from "../../api/userApi";

export default function CreateUserForm({ onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createUser({ name, email });
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Gagal membuat user:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 rounded-xl p-8 w-full max-w-2xl border border-white/10 shadow-2xl">
        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            <div className="border-b border-white/10 pb-6">
              <h2 className="text-xl font-semibold text-white">Create New User</h2>
              <p className="mt-1 text-sm text-gray-400">
                Informasi ini akan digunakan untuk membuat akun pengguna baru.
              </p>

              <div className="mt-10 space-y-6">
                
                {/* Field Nama dengan Floating Label */}
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder=" " 
                    className="peer block w-full rounded-md bg-white/5 px-3 pt-6 pb-2 text-white outline-none border border-white/10 focus:border-blue-500 transition-all sm:text-sm"
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-3 top-4 text-gray-400 text-sm transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-500 !peer-[:not(:placeholder-shown)]:top-1.5 !peer-[:not(:placeholder-shown)]:text-xs"
                  >
                    Full Name
                  </label>
                </div>

                {/* Field Email dengan Floating Label */}
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder=" "
                    className="peer block w-full rounded-md bg-white/5 px-3 pt-6 pb-2 text-white outline-none border border-white/10 focus:border-blue-500 transition-all sm:text-sm"
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute left-3 top-4 text-gray-400 text-sm transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-500 !peer-[:not(:placeholder-shown)]:top-1.5 !peer-[:not(:placeholder-shown)]:text-xs"
                  >
                    Email address
                  </label>
                </div>

              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-x-4">
            <button 
              type="button" 
              onClick={onClose}
              className="text-sm font-semibold text-white hover:text-gray-400 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-transparent hover:bg-green-500 text-green-400 font-semibold hover:text-white py-2 px-6 border border-green-500 hover:border-transparent rounded transition-all duration-200 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}