"use client";

import { useState } from "react";

export function DownloadCard({ id }: { id: string }) {
  const [note, setNote] = useState("");
  async function save() {
    setNote("Preparing your card…");
    try {
      const { toPng } = await import("html-to-image");
      const link = document.createElement("a");
      link.href = await toPng(document.getElementById("card")!, { pixelRatio: 3 });
      link.download = `${id}.png`;
      link.click();
      setNote("");
    } catch {
      setNote("The download did not work. A screenshot of the card is fine too.");
    }
  }
  return (
    <>
      <button className="btn" onClick={save}>
        Download my card
      </button>
      <span role="status">{note}</span>
    </>
  );
}

export function PrintButton() {
  return (
    <button className="btn" onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
