"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        {/* โลโก้ */}
        <Link className="navbar-brand" href="/">
          BIGBIKEMOTO
        </Link>

        {/* ปุ่ม toggle สำหรับมือถือ */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* เมนู */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" href="/">
                หน้าแรก
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about">
                เกี่ยวกับ
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/services">
                บริการ
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/contact">
                ติดต่อ
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
