import { useState, useEffect } from "react";
import Swal from "sweetalert2";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    date: "",
    time: "",
  });
  const [editId, setEditId] = useState(null);

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    const storedEvents = localStorage.getItem("events");
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    } else {
      const initialEvents = [
        { id: 1, title: "Mini MBA-1", date: "2025-08-19", time: "10:00" },
        { id: 2, title: "Rəhbərlər ilə görüş-4", date: "2025-08-19", time: "15:00" },
        { id: 3, title: "Mini MBA-2", date: "2025-08-20", time: "10:00" },
        { id: 4, title: "Odoo Vebinar", date: "2025-08-20", time: "15:00" },
        { id: 5, title: "Mini MBA-3", date: "2025-08-21", time: "10:00" },
        { id: 6, title: "Bitrix Vebinar", date: "2025-08-21", time: "16:00" },
        { id: 7, title: "Mini MBA-4", date: "2025-08-22", time: "10:00" },
        { id: 8, title: "Rəhbərlər ilə görüş-5", date: "2025-08-22", time: "11:00" },
      ];
      setEvents(initialEvents);
      localStorage.setItem("events", JSON.stringify(initialEvents));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isAdmin) {
      Swal.fire("İcazə yoxdur", "Yalnız admin tədbir əlavə edə bilər!", "error");
      return;
    }

    if (editId !== null) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === editId ? { ...form, id: editId } : ev))
      );
      setEditId(null);
    } else {
      const newId = events.length
        ? Math.max(...events.map((ev) => ev.id)) + 1
        : 1;
      setEvents([...events, { ...form, id: newId }]);
    }

    setForm({ id: null, title: "", date: "", time: "" });
  };

  const handleEdit = (id) => {
    if (!isAdmin) {
      Swal.fire("İcazə yoxdur", "Yalnız admin tədbiri dəyişə bilər!", "error");
      return;
    }
    const ev = events.find((e) => e.id === id);
    if (ev) {
      setForm(ev);
      setEditId(id);
    }
  };

  const handleDelete = (id) => {
    if (!isAdmin) {
      Swal.fire("İcazə yoxdur", "Yalnız admin tədbiri silə bilər!", "error");
      return;
    }
    const event = events.find((ev) => ev.id === id);

    Swal.fire({
      title: "Əminsiniz?",
      text: `"${event?.title}" adlı görüş silinəcək!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Bəli, sil",
      cancelButtonText: "Ləğv et",
    }).then((result) => {
      if (result.isConfirmed) {
        setEvents((prev) => prev.filter((ev) => ev.id !== id));
        Swal.fire("Silindi!", "Tədbir uğurla silindi.", "success");
      }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Görüşlər</h2>

      {isAdmin && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              name="title"
              placeholder="Tədbir adı"
              value={form.title}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="border p-2 rounded focus:outline-blue-600"
              required
            />
            <input
              name="time"
              type="time"
              value={form.time}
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

      <ul className="space-y-2">
        {events.map((e) => (
          <li
            key={e.id}
            className="bg-white p-3 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 cursor-pointer"
          >
            <div>
              <span className="font-semibold">{e.title}</span>
            </div>
            <div className="space-x-2">
              <span className="text-gray-600 mr-3">
                {e.date} | {e.time}
              </span>

              {isAdmin && (
                <>
                  <button
                    onClick={() => handleEdit(e.id)}
                    className="bg-yellow-400 text-white px-2 py-1 rounded"
                  >
                    <i className="fa-regular fa-pen-to-square"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(e.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    <i className="fa-solid fa-delete-left"></i>
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
