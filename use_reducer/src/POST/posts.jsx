import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        const response = await fetch(
          "api-blogs-production.up.railway.app"
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data dari server");
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        toast.error(err.message || "Terjadi kesalahan");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

    if (loading)
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-white">
            <span className="loading loading-spinner loading-lg text-orange-500"></span>
            <p className="mt-4 text-sm text-gray-500">Memuat data...</p>
            </div>
    );

  return (
    <>
      {/* TOASTER */}
      <Toaster position="top-right" reverseOrder={false} />

  <section className="max-w-6xl mx-auto px-6 py-10 bg-white rounded-2xl shadow-sm">
  <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
    Daftar Posts
  </h1>

  {posts.length === 0 ? (
    <p className="text-center text-gray-500">
      Data tidak tersedia
    </p>
  ) : (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <article
          key={post.id}
          className="bg-white border rounded-xl p-6 shadow
                     hover:shadow-lg hover:-translate-y-1
                     transition-all duration-300"
        >
          <span className="text-xs font-semibold text-orange-500">
            Post #{post.id}
          </span>

          <h3 className="mt-2 font-bold text-lg line-clamp-2 text-black">
            {post.title}
          </h3>

          <p className="mt-3 text-gray-600 text-sm line-clamp-3">
            {post.body}
          </p>

          <button
            className="mt-4 text-sm font-semibold text-orange-500
                       hover:text-orange-400"
          >
            Read more →
          </button>
        </article>
      ))}
    </div>
  )}
</section>

    </>
  );
}
