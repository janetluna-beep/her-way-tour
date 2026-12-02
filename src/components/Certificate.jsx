import { useEffect, useRef, useState } from "react";
import logoUrl from "../assets/img/logo.png";

const W = 800;
const H = 1080;
const FONT_SCRIPT = '"Kaushan Script", cursive';
const FONT_DISPLAY = '"Itim", sans-serif';
const FONT_BODY = '"Mali", sans-serif';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// shrink the font until the text fits the given width
function fitText(ctx, text, family, startSize, maxWidth) {
  let size = startSize;
  do {
    ctx.font = `${size}px ${family}`;
    size -= 2;
  } while (ctx.measureText(text).width > maxWidth && size > 20);
}

async function drawCertificate(canvas, name, totalScore, maxTotal, stars) {
  const [logo] = await Promise.all([
    loadImage(logoUrl),
    document.fonts.load(`60px ${FONT_SCRIPT}`, "Kesong"),
    document.fonts.load(`30px ${FONT_DISPLAY}`, "Certificate"),
    document.fonts.load(`30px ${FONT_BODY}`, "certifies"),
  ]);

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = "center";

  ctx.fillStyle = "#fffdf5";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#8fd9b6";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#fffdf5";
  ctx.fillRect(18, 18, W - 36, H - 36);

  ctx.strokeStyle = "#1f9d62";
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 10]);
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.setLineDash([]);

  const logoW = 190;
  const logoH = (logo.height / logo.width) * logoW;
  ctx.drawImage(logo, (W - logoW) / 2, 75, logoW, logoH);

  let y = 75 + logoH + 55;
  ctx.fillStyle = "#3f6355";
  ctx.font = `34px ${FONT_DISPLAY}`;
  ctx.fillText("CERTIFICATE OF COMPLETION", W / 2, y);

  ctx.fillStyle = "#0f5a3a";
  ctx.font = `104px ${FONT_SCRIPT}`;
  y += 105;
  ctx.fillText("Kesong Puti", W / 2, y);
  y += 92;
  ctx.fillText("Master", W / 2, y);

  y += 66;
  ctx.fillStyle = "#12332a";
  ctx.font = `28px ${FONT_BODY}`;
  ctx.fillText("This certifies that", W / 2, y);

  y += 76;
  const shown = name.trim() || "Kesong Puti Fan";
  ctx.fillStyle = "#f26b3a";
  fitText(ctx, shown, FONT_SCRIPT, 68, W - 160);
  ctx.fillText(shown, W / 2, y);

  ctx.strokeStyle = "#f9b233";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 230, y + 22);
  ctx.quadraticCurveTo(W / 2, y + 40, W / 2 + 230, y + 22);
  ctx.stroke();

  y += 82;
  ctx.fillStyle = "#12332a";
  ctx.font = `27px ${FONT_BODY}`;
  ctx.fillText("made kesong puti the traditional way —", W / 2, y);
  y += 42;
  ctx.fillText("from carabao milk to banana-leaf parcel!", W / 2, y);

  y += 90;
  ctx.fillStyle = "#f9b233";
  ctx.font = `64px ${FONT_DISPLAY}`;
  ctx.fillText("★".repeat(stars) + "☆".repeat(3 - stars), W / 2, y);

  y += 50;
  ctx.fillStyle = "#3f6355";
  ctx.font = `26px ${FONT_BODY}`;
  ctx.fillText(`Score: ${totalScore} / ${maxTotal}`, W / 2, y);

  const date = new Date().toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  ctx.font = `22px ${FONT_BODY}`;
  ctx.fillText(`Her Way · A Taste of Tradition · Sta. Cruz, Laguna`, W / 2, H - 105);
  ctx.fillText(date, W / 2, H - 72);
}

export default function Certificate({ totalScore, maxTotal, stars }) {
  const canvasRef = useRef(null);
  const [name, setName] = useState("");

  useEffect(() => {
    let cancelled = false;
    drawCertificate(canvasRef.current, name, totalScore, maxTotal, stars).catch(() => {
      if (!cancelled) console.warn("Could not draw certificate");
    });
    return () => {
      cancelled = true;
    };
  }, [name, totalScore, maxTotal, stars]);

  // Phones: open the share sheet (Save Image / Photos). Elsewhere: plain download.
  const handleSave = () => {
    canvasRef.current.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "kesong-puti-master-certificate.png", { type: "image/png" });

      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "Kesong Puti Master" });
          return;
        } catch (err) {
          if (err.name === "AbortError") return;
        }
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  return (
    <>
      <label className="name-field">
        Type your name for the certificate
        <input
          className="name-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={32}
          placeholder="Your name"
          autoComplete="name"
        />
      </label>
      <canvas
        ref={canvasRef}
        className="cert-canvas"
        width={W}
        height={H}
        role="img"
        aria-label={`Kesong Puti Master certificate for ${name.trim() || "you"}, score ${totalScore} of ${maxTotal}`}
      />
      <button className="btn alt tap-btn" onClick={handleSave}>
        ⬇️ Save certificate
      </button>
    </>
  );
}
