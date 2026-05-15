function ExpenseList({ daftar, hapusData }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Riwayat Pengeluaran</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {daftar.map((item) => (
          <li
            key={item.id}
            style={{
              borderBottom: "1px solid #ccc",
              padding: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div>{item.nama}</div>

              <div
                style={{
                  fontWeight: "bold",
                  color: "#e74c3c",
                }}
              >
                Rp {item.harga.toLocaleString()}
              </div>
            </div>

            <button
              onClick={() => hapusData(item.id)}
              style={{
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "8px 12px",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
