import { useEffect, useRef, useState } from "react";

const W = 1000;
const H = 700;

function drawCertificate(canvas, name, totalScore, maxTotal, stars) {
  const ctx = canvas.getContext("2d");

  // paper background
  ctx.fillStyle = "#fff8e7";
  ctx.fillRect(0, 0, W, H);

  // dashed green frame
  ctx.strokeStyle = "#2e7d32";
  ctx.lineWidth = 6;
  ctx.setLineDash([18, 12]);
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.setLineDash([]);

  ctx.textAlign = "center";
  ctx.fillStyle = "#1b5e20";

  ctx.font = "42px Caveat, cursive";
  ctx.fillText("Her Way · A Taste of Tradition", W / 2, 120);

  ctx.font = "bold 64px Caveat, cursive";
  ctx.fillText("Kesong Puti Master", W / 2, 210);

  ctx.font = "30px Nunito, sans-serif";
  ctx.fillStyle = "#3e2723";
  ctx.fillText("This certifies that", W / 2, 290);

  ctx.font = "bold 56px Caveat, cursive";
  ctx.fillStyle = "#1b5e20";
  ctx.fillText(name, W / 2, 360);

  // underline flourish
  ctx.strokeStyle = "#f9a825";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 220, 385);
  ctx.quadraticCurveTo(W / 2, 405, W / 2 + 220, 385);
  ctx.stroke();

  ctx.font = "28px Nunito, sans-serif";
  ctx.fillStyle = "#3e2723";
  ctx.fillText(
    "has mastered the traditional art of making kesong puti —",
    W / 2,
    450,
  );
  ctx.fillText("from carabao milk to banana-leaf parcel.", W / 2, 488);

  ctx.font = "bold 40px Nunito, sans-serif";
  ctx.fillStyle = "#f57f17";
  ctx.fillText("★".repeat(stars) + "☆".repeat(3 - stars), W / 2, 555);

  ctx.font = "26px Nunito, sans-serif";
  ctx.fillStyle = "#6d4c41";
  ctx.fillText(`Score: ${totalScore} / ${maxTotal}`, W / 2, 600);

  const date = new Date().toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  ctx.font = "22px Nunito, sans-serif";
  ctx.fillText(`Sta. Cruz, Laguna · ${date}`, W / 2, 650);

  ctx.font = "40px serif";
  ctx.fillText("🐃", 90, 100);
  ctx.fillText("🍃", W - 90, 100);
  ctx.fillText("🧀", 90, H - 70);
  ctx.fillText("🎀", W - 90, H - 70);
}

export default function Certificate({ totalScore, maxTotal, stars }) {
  const canvasRef = useRef(null);
  const [name, setName] = useState("Kesong Puti Fan");

  useEffect(() => {
    if (!canvasRef.current) return;
    // Wait for the display fonts so the canvas renders them correctly
    document.fonts.ready.then(() => {
      if (canvasRef.current) {
        drawCertificate(canvasRef.current, name || "Kesong Puti Fan", totalScore, maxTotal, stars);
      }
    });
  }, [name, totalScore, maxTotal, stars]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.download = "kesong-puti-master-certificate.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <>
      <h3 className="stage-title script">🏅 Your certificate</h3>
      <label style={{ fontWeight: 700 }}>
        Write your name:{" "}
        <input
          className="name-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          aria-label="Name on certificate"
        />
      </label>
      <canvas
        ref={canvasRef}
        className="cert-preview"
        width={W}
        height={H}
        aria-label={`Certificate of Kesong Puti Master for ${name}, score ${totalScore} of ${maxTotal}`}
      />
      <button className="btn alt" onClick={handleDownload}>
        ⬇️ Download my certificate
      </button>
    </>
  );
}
