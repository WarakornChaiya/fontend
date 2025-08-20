"use client";

export default function Card() {
  const cardStyle = {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    border: "2px solid #b30000",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    transform: "none",
    boxShadow: "none",
  };

  const cardHover = {
    transform: "scale(1.05)",
    boxShadow: "0 0 20px #ff0000",
  };

  const btnStyle = {
    backgroundColor: "#b30000",
    color: "#fff",
    border: "none",
    fontWeight: "bold",
    padding: "10px 20px",
  };

  const onEnter = (e) => Object.assign(e.currentTarget.style, cardHover);
  const onLeave = (e) => Object.assign(e.currentTarget.style, cardStyle);

  return (
    <div className="container my-5" style={{ backgroundColor: "#111", padding: "30px", borderRadius: "10px" }}>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {/* Card 1 */}
        <div className="col">
          <div className="card h-100" style={cardStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>
            <img src="/images/Card/Card-01.png" className="card-img-top" alt="Power" style={{ borderBottom: "2px solid #b30000" }} />
            <div className="card-body">
              <h5 className="card-title">🔥 YAMAHA R6</h5>
              <p className="card-text">Unleash the raw energy and dominate your journey.</p>
              <a href="https://www.motorival.com/review-yamaha-yzf-r6/" target="_blank" rel="noopener noreferrer" className="btn" style={btnStyle}>Enter</a>
            </div>
          </div>
        </div>
        {/* Card 2 */}
        <div className="col">
          <div className="card h-100" style={cardStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>
            <img src="/images/Card/Card-02.png" className="card-img-top" alt="Thunder" style={{ borderBottom: "2px solid #b30000" }} />
            <div className="card-body">
              <h5 className="card-title">⚡ CBR 1000rr</h5>
              <p className="card-text">Speed, precision, and impact like a lightning bolt.</p>
              <a href="https://www.autospinn.com/2020/11/review-honda-cbr1000rr-r-sp-81169" target="_blank" rel="noopener noreferrer" className="btn" style={btnStyle}>Enter</a>
            </div>
          </div>
        </div>
        {/* Card 3 */}
        <div className="col">
          <div className="card h-100" style={cardStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>
            <img src="/images/Card/Card-03.png" className="card-img-top" alt="Dark" style={{ borderBottom: "2px solid #b30000" }} />
            <div className="card-body">
              <h5 className="card-title">💀KAWAZAKI H2R</h5>
              <p className="card-text">Feel the unstoppable power of the shadows.</p>
              <a href="https://www.motorcyclenews.com/bike-reviews/kawasaki/ninja-h2r/2015/" target="_blank" rel="noopener noreferrer" className="btn" style={btnStyle}>Enter</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
