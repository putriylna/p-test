import { deleteUser } from "../../api/userApi";
import { HiOutlineTrash } from "react-icons/hi2";

export default function DeleteButton({ id, onSuccess }) {
  const handleDelete = async () => {
    if (!confirm("Yakin hapus user ini?")) return;
    await deleteUser(id);
    onSuccess();
  };

  return (
    <button
      onClick={handleDelete}
      // Gunakan className dari props agar stylenya sinkron dengan tombol lain
      className="px-3 py-1 bg-red-500 rounded text-white"
    >
      {/* Menampilkan ikon yang dikirim dari UserList, atau default jika kosong */}
      <HiOutlineTrash className="size-5" />
    </button>
  );
}