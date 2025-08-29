import { useState } from "react";

function App() {
  // State’ler
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  // Butonlara basıldığında çalışacak fonksiyon
  const handleClick = (type) => {
    setLoading(true);  // Yükleniyor göster
    setResult("");     // Önce sonucu temizle

    // 2 saniye sonra sahte sonuç göster
    setTimeout(() => {
      setResult(`${type} sonucu (şimdilik sahte veri)`);
      setLoading(false);
    }, 2000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Akıllı Çalışma Asistanı</h1>
      <textarea placeholder="Metni buraya yapıştır..." rows={6} cols={50}></textarea>
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => handleClick("Özet")}>Özetle</button>
        <button onClick={() => handleClick("Quiz")}>Quiz</button>
        <button onClick={() => handleClick("Plan")}>Plan</button>
      </div>
      <div style={{ marginTop: "20px" }}>
        {loading && <p>Yükleniyor...</p>}
        {!loading && result && <p>{result}</p>}
      </div>
    </div>
  );
}

export default App;
