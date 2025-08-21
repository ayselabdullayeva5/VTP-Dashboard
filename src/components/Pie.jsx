import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart({ members }) {
  const genderData = useMemo(() => {
    const counts = { Qadın: 0, Kişi: 0 };
    members.forEach((m) => {
      if (m.cins === "Qadın" || m.Cins === "Qadın") counts.Qadın += 1;
      else if (m.cins === "Kişi" || m.Cins === "Kişi") counts.Kişi += 1;
    });
    return {
      labels: ["Qadın", "Kişi"],
      datasets: [
        {
          data: [counts.Qadın, counts.Kişi],
          backgroundColor: [
            "rgba(255, 99, 132, 0.6)",
            "rgba(54, 162, 235, 0.6)",
          ],
          borderColor: ["rgba(255, 99, 132, 1)", "rgba(54, 162, 235, 1)"],
          borderWidth: 1,
        },
      ],
    };
  }, [members]);

  return (
    <div className="w-[300px] mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Cins üzrə pay</h2>
      <Pie data={genderData} />
    </div>
  );
}
