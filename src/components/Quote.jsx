import { useState, useEffect } from "react";

export default function Quote() {
  const [quote, setQuote] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.allorigins.win/raw?url=https://zenquotes.io/api/quotes`
        );
        const data = await res.json();

        // pick a random quote from array
        const random = data[Math.floor(Math.random() * data.length)];
        setQuote(random);
      } catch (err) {
        setQuote({ q: "Could not load quote.", a: "" });
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  if (loading) return <p>Loading motivational quote…</p>;

  return (
    <div className="quote">
      <h3>💡 Motivational Quote</h3>
      <p>
        “{quote.q}” <br />
        <span>- {quote.a || "Unknown"}</span>
      </p>
    </div>
  );
}
