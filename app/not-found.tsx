import Link from "next/link";

// Not-found page: the root layout's skip link targets the main landmark below (ADR-0007 design floor).
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="shell error-shell">
      <section className="error-state">
        <p className="eyebrow accent">FINANCE CONTROL PLANE</p>
        <h1>ไม่พบหน้านี้</h1>
        <p className="muted">ลิงก์นี้ไม่มีในระบบ</p>
        <Link className="back-link" href="/">กลับหน้าแรก</Link>
      </section>
    </main>
  );
}
