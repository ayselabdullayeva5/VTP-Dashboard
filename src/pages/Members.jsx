import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import initialMembers from "../components/Data";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    adSoyad: "",
    yas: "",
    cins: "",
    universitet: "",
    ixtisas: "",
    kurs: "",
    tehsilSeviyesi: "",
  });
  const [editId, setEditId] = useState(null);

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    const stored = localStorage.getItem("members");
    if (stored) {
      setMembers(JSON.parse(stored));
    } else {
      const membersWithId = initialMembers.map((m) => ({
        ...m,
        id: Date.now() + Math.random(),
      }));
      setMembers(membersWithId);
      localStorage.setItem("members", JSON.stringify(membersWithId));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("members", JSON.stringify(members));
  }, [members]);

  const filtered = members.filter(
    (m) =>
      m.adSoyad.toLowerCase().includes(search.toLowerCase()) ||
      m.universitet.toLowerCase().includes(search.toLowerCase()) ||
      m.ixtisas.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAdmin) {
      Swal.fire("Əməliyyat icazəsi yoxdur!", "Yalnız admin dəyişiklik edə bilər.", "error");
      return;
    }

    if (editId !== null) {
      setMembers((prev) =>
        prev.map((m) => (m.id === editId ? { ...form, id: editId } : m))
      );
      setEditId(null);
    } else {
      const newMember = { ...form, id: Date.now() + Math.random() };
      setMembers((prev) => [...prev, newMember]);
    }

    setForm({
      adSoyad: "",
      yas: "",
      cins: "",
      universitet: "",
      ixtisas: "",
      kurs: "",
      tehsilSeviyesi: "",
    });
  };

  const handleEdit = (id) => {
    if (!isAdmin) {
      Swal.fire("İcazə yoxdur!", "Yalnız admin dəyişiklik edə bilər.", "error");
      return;
    }
    const member = members.find((m) => m.id === id);
    setForm(member);
    setEditId(id);
  };

  const handleDelete = (id) => {
    if (!isAdmin) {
      Swal.fire("İcazə yoxdur!", "Yalnız admin silə bilər.", "error");
      return;
    }

    const member = members.find((m) => m.id === id);
    Swal.fire({
      title: "Əminsiniz?",
      text: `${member.adSoyad} adlı iştirakçı silinəcək!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Bəli, sil!",
      cancelButtonText: "Ləğv et",
    }).then((result) => {
      if (result.isConfirmed) {
        setMembers((prev) => prev.filter((m) => m.id !== id));
        Swal.fire("Silindi!", "İştirakçı uğurla silindi.", "success");
      }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">İştirakçılar</h2>

      <input
        type="text"
        placeholder="Axtar..."
        className="border p-2 rounded mb-4 w-full md:w-1/3 focus:outline-blue-600"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />

      {isAdmin && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              name="adSoyad"
              placeholder="Ad Soyad"
              value={form.adSoyad}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="yas"
              type="number"
              placeholder="Yaş"
              value={form.yas}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <select
              name="cins"
              value={form.cins}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            >
              <option value="">Cins seç..</option>
              <option value="Qadın">Qadın</option>
              <option value="Kişi">Kişi</option>
            </select>
            <input
              name="universitet"
              placeholder="Universitet"
              value={form.universitet}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="ixtisas"
              placeholder="İxtisas"
              value={form.ixtisas}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="kurs"
              placeholder="Kurs"
              value={form.kurs}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="tehsilSeviyesi"
              placeholder="Təhsil Səviyyəsi"
              value={form.tehsilSeviyesi}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          >
            {editId !== null ? "Yenilə" : "Əlavə et"}
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-sm">
              <th className="p-2 text-left">Ad/Soyad</th>
              <th className="p-2 text-left">Yaş</th>
              <th className="p-2 text-left">Cins</th>
              <th className="p-2 text-left">Universitet</th>
              <th className="p-2 text-left">İxtisas</th>
              <th className="p-2 text-left">Kurs</th>
              <th className="p-2 text-left">Təhsil Səviyyəsi</th>
              {isAdmin && <th className="p-2 text-left">Əməliyyatlar</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr
                key={m.id}
                className="border-b hover:bg-gray-50 text-sm cursor-pointer"
              >
                <td className="p-2">{m.adSoyad}</td>
                <td className="p-2">{m.yas}</td>
                <td className="p-2">{m.cins}</td>
                <td className="p-2">{m.universitet}</td>
                <td className="p-2">{m.ixtisas}</td>
                <td className="p-2">{m.kurs}</td>
                <td className="p-2">{m.tehsilSeviyesi}</td>
                {isAdmin && (
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(m.id)}
                      className="bg-yellow-400 text-white px-2 py-1 rounded"
                    >
                      <i className="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(m.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      <i className="fa-solid fa-delete-left"></i>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
