import Sidebar from "../components/layouts/sidebar";

const BiodataPage = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6">
        <h1 className="text-3xl font-bold mb-5">
          Biodata Mahasiswa
        </h1>

        <div className="bg-white shadow rounded-xl p-6">
          <p>
            Nama: Farih Amrullah Aly
          </p>

          <p>
            NIM: 24090114
          </p>

          <p>
            Mata Kuliah:
            Pemrograman Web
          </p>
        </div>
      </div>
    </div>
  );
};

export default BiodataPage;