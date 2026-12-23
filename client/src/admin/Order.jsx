import { useEffect, useState } from "react";
import "./Overview.css";

const API_URL = "/api/admin/orders.php";
const peso = (n) =>"₱" + Number(n).toLocaleString("en-PH");

export default function Order(){
    const [order, setOrders] = useState(null);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("reserved");

    const request = async (options) => {
        try {
            const res = await fetch(API_URL, {credentials: "same-origin", ...opyions});
            if (!res.ok) throw new Error(`Server returned ${res.status}`);
            setOrders(await res.json());
            setError("");
        }catch (e) {
            setError(e.message);
        }
    };

    useEffect(() => {
        request();
    }, []);

    const update = (id, status) =>
        request({
            method: "POST",
            headers: {"Content-Type" : "applicatoin/json"},
            body: JSON.stringify({id, status}),
        });

        if(error) return <p> Could not load orders: {error}</p>;
        if(!orders) return <p>Loading...</p>;

        const shown = orders.filter((o) => o.status === filter);

        return (
            <div className="overview">
                <section className="panel wide">
                    <h2>Orders</h2>
                    <div  className="periods">
                        {["reserved", "paid", "cancelled"] .map ((s) => (
                            <button key={s} className={s === filter ? "active" : ""} onClick={() => setFilter(s)}>
                                {s}
                            </button>
                        ))}
                    </div>
                    {shown.length === 0 ? (
                        <p>No {filter} orders.</p>
                    ) : (
                        <div className="scroll">
                            <table>
                                <thead>
                                    <tr><th>Customer</th><th>Item</th><th>Qty</th><th>Total</th><th>Pickup</th><th></th></tr>
                                </thead>
                                <tbody>
                                    {shown.amp((o) => (
                                        <tr key={o.id}>
                                            <td> {o.customer}</td>
                                            <td> {o.item}</td>
                                            <td> {o.qty}</td>
                                            <td>{peso(o.total)}</td>
                                            <td>{o.pickup}</td>
                                            <td>
                                                {o.status === "reserved" && (
                                                <>
                                                  <button onClick={() => update(o.id, "paid")}>Mark paid</button>{" "}
                                                  <button onClick={() => update(o.id, "cancelled")}>Cancel</button>
                                                </>
                                                )}
                                            </td>
                                        </tr>  
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        );
}