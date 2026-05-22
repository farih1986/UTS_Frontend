import { useEffect, useState } from "react";
import Sidebar from "../components/layouts/sidebar";
import { BASE_URL } from "../lib/api";

console.log(import.meta.env.VITE_API_URL);

const DashboardPage = () => {

  const [totalCategories, setTotalCategories] =
    useState(0);

  const [totalSpeakers, setTotalSpeakers] =
    useState(0);

  const [totalEvents, setTotalEvents] =
    useState(0);

  const [latestEvents, setLatestEvents] =
    useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // =========================
  // FETCH DASHBOARD DATA
  // =========================

  const fetchDashboardData =
    async () => {

      try {

        // FETCH CATEGORY
        const categoryResponse =
          await fetch(`${BASE_URL}/categories`
          );

        const categoryData =
          await categoryResponse.json();

        setTotalCategories(
          categoryData.length
        );

        // FETCH SPEAKER
        const speakerResponse =
          await fetch(
            `${BASE_URL}/speakers`
          );

        const speakerData =
          await speakerResponse.json();

        setTotalSpeakers(
          speakerData.length
        );

        // FETCH EVENT
        const eventResponse =
          await fetch(
            `${BASE_URL}/events`
          );

        const eventData =
          await eventResponse.json();

        setTotalEvents(
          eventData.length
        );

        setLatestEvents(
          eventData.slice(0, 5)
        );

      } catch (error) {

        console.log(error);

        alert(
          "Gagal mengambil data dashboard"
        );
      }
    };

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="p-6 flex-1">

        {/* HEADER */}

        <h1 className="text-3xl font-bold mb-2">
          Dashboard
        </h1>

        <p className="text-gray-500 mb-8">
          Sistem Manajemen Event
        </p>

        {/* CARD */}

        <div className="grid grid-cols-3 gap-5 mb-8">

          {/* CATEGORY */}

          <div className="bg-white p-5 rounded-xl shadow">

            <h2 className="text-gray-500 text-sm mb-2">
              Total Categories
            </h2>

            <h1 className="text-4xl font-bold text-blue-600">
              {totalCategories}
            </h1>

          </div>

          {/* SPEAKER */}

          <div className="bg-white p-5 rounded-xl shadow">

            <h2 className="text-gray-500 text-sm mb-2">
              Total Speakers
            </h2>

            <h1 className="text-4xl font-bold text-green-600">
              {totalSpeakers}
            </h1>

          </div>

          {/* EVENT */}

          <div className="bg-white p-5 rounded-xl shadow">

            <h2 className="text-gray-500 text-sm mb-2">
              Total Events
            </h2>

            <h1 className="text-4xl font-bold text-purple-600">
              {totalEvents}
            </h1>

          </div>

        </div>

        {/* LATEST EVENTS */}

        <div className="bg-white p-5 rounded-xl shadow">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-xl font-bold">
              Latest Events
            </h2>

            <button
              onClick={fetchDashboardData}

              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Refresh
            </button>

          </div>

          <table className="w-full border">

            <thead>

              <tr>

                <th className="border p-2">
                  Event
                </th>

                <th className="border p-2">
                  Category
                </th>

                <th className="border p-2">
                  Speaker
                </th>

                <th className="border p-2">
                  Location
                </th>

                <th className="border p-2">
                  Date
                </th>

              </tr>

            </thead>

            <tbody>

              {latestEvents.length > 0 ? (

                latestEvents.map(
                  (item) => (

                    <tr key={item.id}>

                      <td className="border p-2">
                        {item.name}
                      </td>

                      <td className="border p-2">
                        {item.category?.name}
                      </td>

                      <td className="border p-2">
                        {item.speaker?.name}
                      </td>

                      <td className="border p-2">
                        {item.location}
                      </td>

                      <td className="border p-2">
                        {new Date(
                          item.dateEvent
                        ).toLocaleDateString()}
                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan={5}

                    className="border p-4 text-center text-gray-500"
                  >
                    Belum ada event
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default DashboardPage;
