import html2canvas from "html2canvas";
import { useEffect, useState } from "react";
import { Copy, Download, Link as LinkIcon } from "lucide-react";

function sanitizeFilename(text) {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "design";
}

export default function DownloadButtons({ previewRef, arabicText, inputText, onDownload, statusMessage }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (statusMessage) {
      setStatus(statusMessage);
    }
  }, [statusMessage]);

  const flashStatus = (message) => {
    setStatus(message);
    window.setTimeout(() => setStatus(""), 1800);
  };

  const onCopyArabic = async () => {
    if (!arabicText) {
      flashStatus("Generate text first");
      return;
    }
    await navigator.clipboard.writeText(arabicText);
    flashStatus("Arabic text copied");
  };

  const onDownloadInternal = async () => {
    if (!previewRef.current) {
      flashStatus("Preview not ready");
      return;
    }

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });

    const link = document.createElement("a");
    link.download = `arabic-calligraphy-${sanitizeFilename(inputText)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    flashStatus("PNG download started");
  };

  const handleDownloadClick = async () => {
    if (onDownload) {
      await onDownload();
      return;
    }
    await onDownloadInternal();
  };

  const onCopyLink = async () => {
    const url = new URL(window.location.href);
    if (inputText) {
      url.searchParams.set("text", inputText);
    }
    await navigator.clipboard.writeText(url.toString());
    flashStatus("Link copied");
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="section-title text-xl text-slate-800">Download</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onCopyArabic}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-slate-500"
        >
          <Copy size={16} />
          Copy Arabic Text
        </button>

        <button
          type="button"
          onClick={handleDownloadClick}
          className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-gold-300"
        >
          <Download size={16} />
          Download PNG
        </button>

        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-slate-500"
        >
          <LinkIcon size={16} />
          Copy Link
        </button>
      </div>

      <p className="mt-3 min-h-5 text-xs text-slate-600">{status}</p>
    </section>
  );
}
