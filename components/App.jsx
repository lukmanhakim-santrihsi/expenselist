import { useState } from "react";
import ExpenseList from "./components/ExpenseList.jsx";

function App() {
  // State daftar pengeluaran
  const [pengeluaran, setPengeluaran] = useState([
    { id: 1, nama: "Beli kopi 2", harga: 3000 },
    { id: 2, nama: "Beli gula", harga: 2000 },
  ]);

  // State input
  const [inputNama, setInputNama] = useState("");
  const [inputHarga, setInputHarga] = useState("harap diisi");

  // Tambah data
  const tambahData = (e) => {
    e.preventDefault();

    if (!inputNama || !inputHarga) {
      alert("Input tidak boleh kosong");
      return;
    }

    if (parseInt(inputHarga) < 1000) {
      alert("Harga minimal Rp 1000");
      return;
    }

    const dataBaru = {
      id: Date.now(),
      nama: inputNama,
      harga: parseInt(inputHarga),
    };

    setPengeluaran([...pengeluaran, dataBaru]);

    // Reset input
    setInputNama("harap diisi dengan Barang,Benda,dll");
    setInputHarga("harap diisi dengan senilai 1000");
  };

  // Hapus data
  const hapusData = (id) => {
    const dataBaru = pengeluaran.filter((item) => item.id !== id);

    setPengeluaran(dataBaru);
  };

  // Hitung total
  const total = pengeluaran.reduce(
    (total, item) => total + item.harga,
    0
  );

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h1> Aplikasi Todo List</h1>

      {/* FORM */}
      <form
        onSubmit={tambahData}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Nama pengeluaran..."
          value={inputNama}
          onChange={(e) => setInputNama(e.target.value)}
          style={{ padding: "10px" }}
        />

        <input
          type="number"
          placeholder="Harga (Rp)..."
          value={inputHarga}
          onChange={(e) => setInputHarga(e.target.value)}
          style={{ padding: "10px" }}
        />

        <button
          type="submit"
          disabled={parseInt(inputHarga) < 1000}
          style={{
            padding: "10px",
            backgroundColor: "#2ecc71",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Tambah Pengeluaran
        </button>
      </form>

      {/* LIST */}
      <ExpenseList
        daftar={pengeluaran}
        hapusData={hapusData}
      />

      {/* TOTAL */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#f9f9f9",
          textAlign: "right",
        }}
      >
        <strong
          style={{
            color: total > 1000 ? "red" : "black",
          }}
        >
          Total: Rp {total.toLocaleString()}
        </strong>
      </div>
    </div>
  );
}

export default App;
