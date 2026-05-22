import { useEffect, useState } from "react";
import Sidebar from "../components/layouts/sidebar";

const SpeakerPage = () => {

  const [speakers, setSpeakers] =
    useState<any[]>([]);

  const [name, setName] =
    useState("");

  const [role, setRole] =
    useState("");

  const [image, setImage] =
    useState("");

  const [editId, setEditId] =
    useState<number | null>(null);

  useEffect(() => {
    fetchSpeakers();
  }, []);



  const fetchSpeakers =
    async () => {

      const response =
        await fetch(
          "http://localhost:3000/speakers"
        );

      const data =
        await response.json();

      setSpeakers(data);
    };


  const resetForm = () => {

    setEditId(null);

    setName("");

    setRole("");

    setImage("");
  };


  const createSpeaker =
    async () => {

      // VALIDATION
      if (
        !name ||
        !role ||
        !image
      ) {

        alert(
          "Semua field wajib diisi"
        );

        return;
      }

      const payload = {
        name,
        role,
        image,
      };

      let response;


      if (editId) {

        response = await fetch(
          `http://localhost:3000/speakers/${editId}`,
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
          "http://localhost:3000/speakers",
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
          "Gagal menyimpan speaker"
        );

        return;
      }

      resetForm();

      fetchSpeakers();
    };

  const deleteSpeaker =
    async (
      id: number
    ) => {

      const confirmDelete =
        confirm(
          "Yakin ingin menghapus speaker?"
        );

      if (!confirmDelete)
        return;

      await fetch(
        `http://localhost:3000/speakers/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchSpeakers();
    };

  const editSpeaker = (
    item: any
  ) => {

    setEditId(item.id);

    setName(item.name);

    setRole(item.role);

    setImage(item.image);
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
          Speaker CRUD
        </h1>


        <div className="
          flex
          gap-3
          mb-5
        ">


          <input
            placeholder="Nama"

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
            placeholder="Role"

            value={role}

            onChange={(e) =>
              setRole(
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
            placeholder="Image URL"

            value={image}

            onChange={(e) =>
              setImage(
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

        </div>


        <div className="mb-6">

          <button
            onClick={createSpeaker}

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
              ? "Update Speaker"
              : "Tambah Speaker"}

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
                Nama
              </th>

              <th className="
                border
                p-2
              ">
                Role
              </th>

              <th className="
                border
                p-2
              ">
                Image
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

            {speakers.map(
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
                    {item.role}
                  </td>

                  <td className="
                    border
                    p-2
                  ">

                    <img
                      src={item.image}
                      alt={item.name}

                      className="
                        w-16
                        h-16
                        object-cover
                        rounded-lg
                      "
                    />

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
                          editSpeaker(item)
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
                          deleteSpeaker(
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

export default SpeakerPage;