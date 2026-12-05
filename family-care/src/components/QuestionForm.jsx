export default function QuestionForm({ items, opsi, jawaban, setJawaban }) {
  return (
    <div className="question-list">
      {items.map((item, idx) => (
        <div key={item.id} className="card question">
          <p className="q-text">
            <span className="q-num">{idx + 1}.</span> {item.teks}
          </p>
          <div className="chips chips-options">
            {opsi.map((o) => (
              <button
                type="button"
                key={o.nilai}
                className={`chip ${jawaban[item.id] === o.nilai ? "active" : ""}`}
                onClick={() => setJawaban({ ...jawaban, [item.id]: o.nilai })}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
