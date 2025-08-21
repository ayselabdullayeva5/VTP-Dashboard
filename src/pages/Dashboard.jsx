import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import PieChart from "../components/Pie";
import React, { useEffect, useState } from "react";

const data = [
  { name: "May", users: 80 },
  { name: "Iyun", users: 65 },
  { name: "Iyul", users: 48 },
  { name: "Avqust", users: 32 },
];

export default function Dashboard() {
  const [members, setMembers] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedMembers = JSON.parse(localStorage.getItem("members")) || [];
    setMembers(savedMembers);

    const savedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(savedEvents);
  }, []);

  const upcomingEvents = events
    .filter((ev) => {
      const eventDateTime = new Date(`${ev.date}T${ev.time}`);
      return eventDateTime >= new Date();
    })
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
    )
    .slice(0, 3);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="bg-white shadow p-4 rounded-lg mt-6">
        <h3 className="mb-4 text-xl font-bold">Ən yaxın görüşlər</h3>
        {upcomingEvents.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Tədbir</th>
                <th className="p-2 border">Tarix</th>
                <th className="p-2 border">Saat</th>
              </tr>
            </thead>
            <tbody>
              {upcomingEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-gray-50">
                  <td className="p-2 border">{ev.title}</td>
                  <td className="p-2 border">{ev.date}</td>
                  <td className="p-2 border">{ev.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500 text-xl font-bold">Heç bir yaxın görüş yoxdur.</p>
        )}
      </div>
      <div className="bg-white shadow p-4 rounded-lg mb-6">
        <div className="flex">
          <PieChart members={members} />
          <div>
            <h3 className="text-xl font-bold mb-6 text-center">İstifadəçilərin aktivliyi</h3>
            <ResponsiveContainer
              width={500}
              height={300}
            >
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
