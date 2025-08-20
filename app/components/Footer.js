'use client';

export default function Footer() {
  return (
    <footer className="text-center text-lg-start bg-dark text-light">
      {/* Section: Promotion / Social media */}
      <section className="d-flex justify-content-between p-4 border-bottom">
        <div className="text-start">
          <p className="mb-0">
            📣 โปรโมชั่น แจกจุก ๆ! ลดราคาสูงสุด 50,000 บาท สำหรับรถรุ่นสปอร์ตและบิ๊กไบค์ทุกรุ่น รายละเอียดตามรายการ
            🏁 ฟรี! Racing ฟรี 1 ปี 💳 ผ่อนสบาย 0% นานสูงสุด 24 เดือน
            📅 ระยะเวลา: วันนี้ – 31 สิงหาคม 2568
          </p>
        </div>
        <div className="d-flex align-items-center">
          <a href="#" className="me-3 text-reset"><i className="fab fa-facebook-f" /></a>
          <a href="#" className="me-3 text-reset"><i className="fab fa-instagram" /></a>
        </div>
      </section>

      {/* Section: Contact & Links */}
      <section className="p-4">
        <div className="container text-md-start">
          <div className="row">
            {/* Contact Info */}
            <div className="col-md-4 mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
              <p>📍 ที่อยู่: 123/45 ถนนสายทุ่ง แขวง/ตำบล ... เขต/อำเภอ ... จังหวัด ... 12345</p>
              <p>📞 โทร: 08X-XXX-XXXX</p>
              <p>💬 LINE ID: @RoadPredator</p>
              <p>🌐 Facebook / Instagram: facebook.com/RoadPredator / instagram: RoadPredator.com</p>
              <p>🕒 เปิด-ปิด: จันทร์-เสาร์ 09:00 - 19:00, อาทิตย์ 10:00 - 17:00</p>
            </div>

            {/* Links or Services */}
            <div className="col-md-4 mb-4">
              <h6 className="text-uppercase fw-bold mb-3">บริการ</h6>
              <p><a href="#!" className="text-reset">Home</a></p>
              <p><a href="#!" className="text-reset">Shop</a></p>
              <p><a href="#!" className="text-reset">Motorcycle</a></p>
            </div>

            {/* Optional Section */}
            <div className="col-md-4 mb-4">
              <h6 className="text-uppercase fw-bold mb-3">หมายเหตุ</h6>
              <p>สำหรับข้อมูลเพิ่มเติม โปรดติดต่อร้าน RoadPredator SHOP โดยตรง</p>
            </div>
          </div>
        </div>
      </section>

      {/* Copyright */}
      <div className="text-center p-3" style={{ backgroundColor: 'rgba(255, 0, 0, 0.2)' }}>
        © 2025 RoadPredator SHOP
      </div>
    </footer>
  );
}
