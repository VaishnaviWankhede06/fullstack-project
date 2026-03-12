// import { Bar, Pie } from 'react-chartjs-2';
// import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

// ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const AdminDashboardCharts = ({ admissionsStats, courseStats }) => {
//   // Bar Graph Data - Admissions Per Course
//   const barData = {
//     labels: courseStats.map(c => c.title),
//     datasets: [
//       {
//         label: 'Admissions',
//         data: courseStats.map(c => c.count),
//         backgroundColor: '#516fc1ff',
//       },
//     ],
//   };

//   // Pie Chart Data - Fee Status
//   const pieData = {
//     labels: ['Paid', 'Pending'],
//     datasets: [
//       {
//         data: [admissionsStats.paid, admissionsStats.pending],
//         backgroundColor: ['#22C55E', '#EF4444'],
//       },
//     ],
//   };

//   return (
//     <div className="grid md:grid-cols-2 gap-6">
//       {/* Bar Chart */}
//       <div className="bg-white p-4 rounded shadow">
//         <h4 className="font-semibold text-center mb-2">Admissions by Course</h4>
//         <Bar data={barData} />
//       </div>

//       {/* Pie Chart */}
//       <div className="bg-white p-4 rounded shadow">
//         <h4 className="font-semibold text-center mb-2">Fee Payment Status</h4>
//         <Pie data={pieData} />
//       </div>
//     </div>
//   );
// };

// export default AdminDashboardCharts;



// import { Bar, Pie } from 'react-chartjs-2';
// import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

// ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const AdminDashboardCharts = ({ admissionsStats, courseStats }) => {
//   const barData = {
//     labels: courseStats.map(c => c.title),
//     datasets: [
//       {
//         label: 'Admissions',
//         data: courseStats.map(c => c.count),
//         backgroundColor: '#516fc1ff',
//       },
//     ],
//   };

//   const pieData = {
//     labels: ['Paid', 'Pending'],
//     datasets: [
//       {
//         data: [admissionsStats.paid, admissionsStats.pending],
//         backgroundColor: ['#22C55E', '#EF4444'],
//         borderColor: '#fff',
//         borderWidth: 1,
//       },
//     ],
//   };

//   return (
//     <div className="grid md:grid-cols-2 gap-6">
//       <div className="bg-white p-4 rounded shadow">
//         <h4 className="font-semibold text-center mb-2">Admissions by Course Group</h4>
//         <Bar data={barData} />
//       </div>

//       <div className="bg-white p-4 rounded shadow">
//         <h4 className="font-semibold text-center mb-2">Fee Payment Status</h4>
//         <Pie data={pieData} />
//       </div>
//     </div>
//   );
// };

// export default AdminDashboardCharts;


import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboardCharts = ({ admissionsStats, courseStats }) => {
  const barData = {
    labels: courseStats.map(c => c.title),
    datasets: [
      {
        label: 'Admissions',
        data: courseStats.map(c => c.count),
        backgroundColor: '#3B82F6', // Tailwind blue-500
        borderRadius: 6,
        barThickness: 40,
      },
    ],
  };

  const pieData = {
    labels: ['Paid', 'Pending'],
    datasets: [
      {
        data: [admissionsStats.paid, admissionsStats.pending],
        backgroundColor: ['#10B981', '#F87171'], // green-500, red-400
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {/* Bar Chart */}
      <div className="bg-gradient-to-r from-white to-blue-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition duration-300">
        <h4 className="text-xl font-bold text-blue-800 text-center mb-4">
          📊 Admissions by Course Group
        </h4>
        <div className="w-full h-[300px]">
          <Bar data={barData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-gradient-to-r from-white to-emerald-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition duration-300">
        <h4 className="text-xl font-bold text-emerald-800 text-center mb-4">
          💰 Fee Payment Status
        </h4>
        <div className="w-full h-[300px] flex justify-center items-center">
          <Pie data={pieData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardCharts;
