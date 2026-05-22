import { useEffect, useState } from "react";
import Sidebar from "../components/layouts/sidebar";

const CategoryPage = () => {

  const [categories, setCategories] =
    useState<any[]>([]);

  const [name, setName] =
    useState("");

  const [editId, setEditId] =
    useState<number | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  // =========================
  // FETCH
  // =========================

  const fetchCategories =
    async () => {

      const response =
        await fetch(
          "http://localhost:3000/categories"
        );

      const data =
        await response.json();

      setCategories(data);
    };

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {

    setEditId(null);

    setName("");
  };

  // =========================
  // CREATE / UPDATE
  // =========================

  const createCategory =
    async () => {

      if (!name) {

        alert(
          "Nama category wajib diisi"
        );

        return;
      }

      const payload = {
        name,
      };

      let response;

      // UPDATE
      if (editId) {

        response = await fetch(
          `http://localhost:3000/categories/${editId}`,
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

        // CREATE
        response = await fetch(
          "http://localhost:3000/categories",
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
          "Gagal menyimpan category"
        );

        return;
      }

      resetForm();

      fetchCategories();
    };

  // =========================
  // DELETE
  // =========================

  const deleteCategory =
    async (
      id: number
    ) => {

      const confirmDelete =
        confirm(
          "Yakin ingin menghapus category?"
        );

      if (!confirmDelete)
        return;

      await fetch(
        `http://localhost:3000/categories/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchCategories();
    };

  // =========================
  // EDIT
  // =========================

  const editCategory = (
    item: any
  ) => {

    setEditId(item.id);

    setName(item.name);
  };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-6">

        <h1 className="text-2xl font-bold mb-5">
          Category CRUD
        </h1>

        {/* FORM */}

        <div className="flex gap-3 mb-5">

          <input
            value={name}

            onChange={(e) =>
              setName(
                e.target.value
              )
            }

            placeholder="Nama Category"

            className="border px-3 py-2 rounded-lg"
          />

        </div>

        {/* BUTTON */}

        <div className="mb-6">

          <button
            onClick={createCategory}

            className={`text-white px-4 py-2 rounded-lg ${editId ? "bg-yellow-500" : "bg-blue-600"}`}
          >

            {editId
              ? "Update Category"
              : "Tambah Category"}

          </button>

          {editId && (

            <button
              onClick={resetForm}

              className="bg-gray-500 text-white px-4 py-2 rounded-lg ml-3"
            >
              Cancel
            </button>

          )}

        </div>

        {/* TABLE */}

        <table className="w-full border">

          <thead>

            <tr>

              <th className="border p-2">
                Nama
              </th>

              <th className="border p-2">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {categories.map(
              (item) => (

                <tr key={item.id}>

                  <td className="border p-2">
                    {item.name}
                  </td>

                  <td className="border p-2">

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          editCategory(item)
                        }

                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteCategory(
                            item.id
                          )
                        }

                        className="bg-red-500 text-white px-3 py-1 rounded"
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

export default CategoryPage;