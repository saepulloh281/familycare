import { Link } from "react-router-dom";

export default function ScreeningLayout({ judul, acuan, children }) {
  return (
    <section className="screening-page">
      <Link to="/" className="back">← Kembali</Link>
      <div className="screening-header">
        <div>
          <h1 className="page-title">{judul}</h1>
          {acuan && <p className="subtitle">{acuan}</p>}
        </div>
      </div>
      <div className="screening-body">{children}</div>
    </section>
  );
}
