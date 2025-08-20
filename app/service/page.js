import Image from "next/image";

export default function Service() {
  return (
    <>
      <h1>Service</h1>
      <Image 
        src="/images/service.jpg" // ใส่ path ของรูปภาพในโฟลเดอร์ public
        alt="Our Service"
        width={500}  // ความกว้างของรูป
        height={300} // ความสูงของรูป
      />
    </>
  );
}
