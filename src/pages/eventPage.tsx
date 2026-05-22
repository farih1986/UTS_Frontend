import { useEffect, useState } from "react";
import Sidebar from "../components/layouts/sidebar";

const EventPage = () => {

  const [events, setEvents] =
    useState<any[]>([]);

  const [categories, setCategories] =
    useState<any[]>([]);

  const [speakers, setSpeakers] =
    useState<any[]>([]);

  const [name, setName] = useState("");

  const [location, setLocation] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [dateEvent, setDateEvent] =
    useState("");

  const [categoryId, setCategoryId] =
    useState<number>(0);

  const [speakerId, setSpeakerId] =
    useState<number>(0);

  const [editId, setEditId] =
    useState<number | null>(null);

  useEffect(() => {
    fetchEvents();
    fetchCategories();
    fetchSpeakers();
  }, []);


  const fetchEvents = async () => {

    const response = await fetch(
      "http://localhost:3000/events"
    );

    const data =
      await response.json();

    setEvents(data);
  };

  const fetchCategories =
    async () => {

      const response = await fetch(
        "http://localhost:3000/categories"
      );

      const data =
        await response.json();

      setCategories(data);
    };


  const fetchSpeakers =
    async () => {

      const response = await fetch(
        "http://localhost:3000/speakers"
      );

      const data =
        await response.json();

      setSpeakers(data);
    };


  const resetForm = () => {

    setEditId(null);

    setName("");

    setLocation("");

    setDescription("");

    setDateEvent("");

    setCategoryId(0);

    setSpeakerId(0);
  };


  const createEvent = async () => {

    if (
      !name ||
      !location ||
      !description ||
      !dateEvent ||
      categoryId === 0 ||
      speakerId === 0
    ) {

      alert(
        "Semua field wajib diisi"
      );

      return;
    }

    const payload = {
      name,
      location,
      description,

      dateEvent:
        new Date(dateEvent),

      categoryId,
      speakerId,
    };

    let response;


    if (editId) {

      response = await fetch(
        `http://localhost:3000/events/${editId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            payload
          ),
        }
      );

    } else {


      response = await fetch(
        "http://localhost:3000/events",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            payload
          ),
        }
      );
    }

    const data =
      await response.json();

    console.log(data);

    if (!response.ok) {

      alert(
        "Gagal menyimpan event"
      );

      return;
    }

    resetForm();

    fetchEvents();
  };


  const deleteEvent = async (
    id: number
  ) => {

    const confirmDelete =
      confirm(
        "Yakin ingin menghapus event?"
      );

    if (!confirmDelete) return;

    await fetch(
      `http://localhost:3000/events/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchEvents();
  };

  const editEvent = (
    item: any
  ) => {

    setEditId(item.id);

    setName(item.name);

    setLocation(item.location);

    setDescription(
      item.description
    );

    setDateEvent(
      item.dateEvent.split("T")[0]
    );

    setCategoryId(
      item.categoryId
    );

    setSpeakerId(
      item.speakerId
    );
  };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-6">

        <h1 className="
          text-2xl
          font-bold
          mb-5
        ">
          Event CRUD
        </h1>


        <div className="
          grid
          grid-cols-2
          gap-4
          mb-8
        ">

          {/* NAME */}

          <input
            placeholder="Nama Event"

            value={name}

            onChange={(e) =>
              setName(
                e.target.value
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          />

          <input
            placeholder="Lokasi"

            value={location}

            onChange={(e) =>
              setLocation(
                e.target.value
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          />


          <input
            type="date"

            value={dateEvent}

            onChange={(e) =>
              setDateEvent(
                e.target.value
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          />


          <input
            placeholder="Description"

            value={description}

            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          />


          <select
            value={categoryId}

            onChange={(e) =>
              setCategoryId(
                Number(
                  e.target.value
                )
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          >

            <option value={0}>
              Pilih Category
            </option>

            {categories.map(
              (item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name}
                </option>

              )
            )}

          </select>


          <select
            value={speakerId}

            onChange={(e) =>
              setSpeakerId(
                Number(
                  e.target.value
                )
              )
            }

            className="
              border
              px-3
              py-2
              rounded-lg
            "
          >

            <option value={0}>
              Pilih Speaker
            </option>

            {speakers.map(
              (item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name}
                </option>

              )
            )}

          </select>

        </div>


        <div className="mb-6">

          <button
            onClick={createEvent}

            className={`
              text-white
              px-4
              py-2
              rounded-lg

              ${
                editId
                  ? "bg-yellow-500"
                  : "bg-blue-600"
              }
            `}
          >

            {editId
              ? "Update Event"
              : "Tambah Event"}

          </button>

          {editId && (

            <button
              onClick={resetForm}

              className="
                bg-gray-500
                text-white
                px-4
                py-2
                rounded-lg
                ml-3
              "
            >
              Cancel
            </button>

          )}

        </div>


        <table className="
          w-full
          border
        ">

          <thead>

            <tr>

              <th className="
                border
                p-2
              ">
                Event
              </th>

              <th className="
                border
                p-2
              ">
                Category
              </th>

              <th className="
                border
                p-2
              ">
                Speaker
              </th>

              <th className="
                border
                p-2
              ">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {events.map(
              (item) => (

                <tr key={item.id}>

                  <td className="
                    border
                    p-2
                  ">
                    {item.name}
                  </td>

                  <td className="
                    border
                    p-2
                  ">
                    {item.category?.name}
                  </td>

                  <td className="
                    border
                    p-2
                  ">
                    {item.speaker?.name}
                  </td>

                  <td className="
                    border
                    p-2
                  ">

                    <div className="
                      flex
                      gap-2
                    ">

                      <button
                        onClick={() =>
                          editEvent(item)
                        }

                        className="
                          bg-yellow-500
                          text-white
                          px-3
                          py-1
                          rounded
                        "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteEvent(
                            item.id
                          )
                        }

                        className="
                          bg-red-500
                          text-white
                          px-3
                          py-1
                          rounded
                        "
                      >
                        Hapus
                      </button>

                    </div>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default EventPage;