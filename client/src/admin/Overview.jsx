import { useEffect, useSate, useState } from "react";
import "./Overview.css";

const API_URL = "http://localhoast/bakery/api/dashboard.php";

const peso = (n) => "P" + n.toLocalString("en-PH");

export default function Overview() {
    const [data,seData] = useState(null);
    const [error, setError] = useSate("");
    const [period,setPeriod] = useState("Day");

    useEffect(() => {
        fetch(API_URL)
        .then((res) => {
            if (!res.ok) throw new Error(`Server returned ${res.status}`);
        return res.json();
        })
        .then(setData)
        .catch((e) => setError (e.message));
    }, []);

    if (error) return <p>Could not load the dashboard : {error}</p>;
    if (!data) return <p>Loading...</p>;

    const alerts = data.stock.filter((p) => p.left <= 5);

    const downloadCsv = () => {
        const rows =[["Period", "Revenue"], ...Object.entries(data.revenue)];
        const blob = new Blob([rows.map((r) => r.join(",")) .join("\n")], { type: 
            "text/csv"});
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "revenue.csv";
            link.click();
            URL.revokeObjectURL(link.href);
        };

    return (
    <div className="overview">
      <section className="panel">
        <h2>Revenue</h2>
        <div className="periods">
          {Object.keys(data.revenue).map((p) => (
            <button key={p} className={p === period ? "active" : ""} onClick={() => setPeriod(p)}>
              {p}
            </button>
          ))}
        </div>
        <p className="big">{peso(data.revenue[period])}</p>
        <button className="csv" onClick={downloadCsv}>Download CSV</button>
      </section>

      <section className="panel">
        <h2>Today's best sale</h2>
        {data.bestSale ? (
          <>
            <p className="big">{data.bestSale.name}</p>
            <p>{data.bestSale.sold} sold, {peso(data.bestSale.total)}</p>
          </>
        ) : (
          <p>No sales yet today.</p>
        )}
      </section>

      <section className="panel wide">
        <h2>Reserved orders</h2>
        {data.reservations.length === 0 ? (
          <p>No reservations yet.</p>
        ) : (
          <div className="scroll">
            <table>
              <thead>
                <tr><th>Customer</th><th>Item</th><th>Qty</th><th>Pickup</th></tr>
              </thead>
              <tbody>
                {data.reservations.map((r) => (
                  <tr key={r.id}>
                    <td>{r.customer}</td><td>{r.item}</td><td>{r.qty}</td><td>{r.pickup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel wide">
        <h2>Inventory alerts</h2>
        {alerts.length === 0 ? (
          <p>All products are well stocked.</p>
        ) : (
          <ul>
            {alerts.map((p) => (
              <li key={p.id}>
                <span>{p.name}</span>
                <strong className={p.left === 0 ? "out" : "low"}>
                  {p.left === 0 ? "Out of stock" : `${p.left} left`}
                </strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}