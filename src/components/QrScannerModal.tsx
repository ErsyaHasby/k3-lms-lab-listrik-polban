"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QrCode, X } from "lucide-react";

interface QrScannerModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrScannerModal({ open, onClose }: QrScannerModalProps) {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState("");
  const scannerRef = useRef<unknown>(null);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    setErrorMsg(null);

    async function startScanner() {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (cancelled) return;
        const scanner = new Html5Qrcode("k3-qr-reader");
        scannerRef.current = scanner;
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            onClose();
            if (decodedText.startsWith("http")) {
              try {
                const url = new URL(decodedText);
                router.push(url.pathname + url.search);
                return;
              } catch {
                // fallback below
              }
            }
            if (decodedText.startsWith("/")) {
              router.push(decodedText);
            } else {
              router.push(`/dashboard?practicum=${encodeURIComponent(decodedText)}`);
            }
          },
          () => {}
        );
      } catch {
        if (!cancelled) {
          setErrorMsg(
            "Kamera tidak tersedia atau izin kamera ditolak. Anda bisa memasukkan kode praktikum secara manual."
          );
        }
      }
    }

    startScanner();

    return () => {
      cancelled = true;
      const scanner = scannerRef.current as {
        isScanning?: boolean;
        stop?: () => Promise<void>;
        clear?: () => void;
      } | null;
      if (scanner?.isScanning && scanner.stop) {
        scanner.stop().catch(() => {});
      }
    };
  }, [open, onClose, router]);

  if (!open) return null;

  function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!manualCode.trim()) return;
    onClose();
    router.push(`/dashboard?code=${encodeURIComponent(manualCode.trim())}`);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <QrCode className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-semibold text-slate-900">
                Scan QR Meja Lab
              </h2>
              <p className="text-xs text-slate-500">
                Arahkan kamera ke stiker QR praktikum
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup scanner"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          <div
            id="k3-qr-reader"
            className="min-h-[220px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
          />
          {errorMsg && (
            <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              {errorMsg}
            </p>
          )}
        </div>

        <form onSubmit={handleManualSubmit} className="mt-4 space-y-2 border-t border-slate-100 pt-4">
          <label className="block text-xs font-medium text-slate-700">
            Atau masukkan kode praktikum (contoh: PRAC-DOL-01)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="PRAC-DOL-01"
              className="h-11 flex-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
            />
            <button
              type="submit"
              className="inline-flex h-11 items-center rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700"
            >
              Buka
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
