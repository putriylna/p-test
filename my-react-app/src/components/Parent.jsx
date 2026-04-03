import { useState } from "react";

export default function Counter() {
  // State
  const [count, setCount] = useState(1);

  // Fungsi untuk menambahkan data "count"
  const addCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      {/* Menampilkan state "count" */}
      <p>Menghitung {count}</p>

      {/* Button menerima fungsi "addCount" */}
      <button onClick={addCount}>Tambah count!</button>
    </div>
  );
}
