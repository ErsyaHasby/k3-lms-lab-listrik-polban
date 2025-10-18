import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Button } from "@spa/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@spa/components/ui/dialog";
import { X, QrCode } from "lucide-react";
import { useToast } from "@spa/hooks/use-toast";

interface QRScannerProps {
  open: boolean;
  onClose: () => void;
  onScanSuccess: (decodedText: string) => void;
}

const QRScanner = ({ open, onClose, onScanSuccess }: QRScannerProps) => {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open && !isScanning) {
      startScanner();
    }

    return () => {
      stopScanner();
    };
  }, [open]);

  const startScanner = async () => {
    try {
      // First, explicitly request camera permission
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: "environment" } 
        });
        // Stop the stream immediately after getting permission
        stream.getTracks().forEach(track => track.stop());
      } catch (permErr: any) {
        console.error("Permission error:", permErr);
        let errorMsg = "Izin kamera diperlukan untuk memindai QR Code.";
        
        if (permErr.name === "NotAllowedError") {
          errorMsg = "Izin kamera ditolak. Silakan klik ikon kamera di address bar dan izinkan akses kamera.";
        } else if (permErr.name === "NotFoundError") {
          errorMsg = "Kamera tidak ditemukan. Pastikan perangkat Anda memiliki kamera.";
        } else if (permErr.name === "NotReadableError") {
          errorMsg = "Kamera sedang digunakan oleh aplikasi lain. Silakan tutup aplikasi tersebut.";
        } else if (permErr.name === "NotSupportedError") {
          errorMsg = "Browser Anda tidak mendukung akses kamera. Gunakan HTTPS atau browser modern.";
        }
        
        toast({
          title: "Akses Kamera Diperlukan",
          description: errorMsg,
          variant: "destructive",
        });
        return;
      }

      // Now start the QR scanner
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;

      // Get available cameras
      const devices = await Html5Qrcode.getCameras();
      
      if (devices.length === 0) {
        throw new Error("No cameras found");
      }

      // Prefer back camera on mobile, any camera on desktop
      let cameraId = devices[0]?.id;
      if (devices.length > 1) {
        // Try to find back camera
        const backCamera = devices.find(device => 
          device.label.toLowerCase().includes('back') || 
          device.label.toLowerCase().includes('rear')
        );
        if (backCamera) {
          cameraId = backCamera.id;
        }
      }

      // Start with specific camera ID for better compatibility
      await scanner.start(
        cameraId,
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          onScanSuccess(decodedText);
          stopScanner();
          onClose();
          toast({
            title: "QR Code Berhasil Dipindai",
            description: "Mengarahkan ke praktikum...",
          });
        },
        (errorMessage) => {
          // Silent error handling for continuous scanning
        }
      );

      setIsScanning(true);
    } catch (err: any) {
      console.error("Error starting scanner:", err);
      
      let errorMsg = "Tidak dapat mengakses kamera. Pastikan browser mendukung fitur ini.";
      
      toast({
        title: "Error",
        description: errorMsg,
        variant: "destructive",
      });
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current && isScanning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
        setIsScanning(false);
      } catch (err) {
        console.error("Error stopping scanner:", err);
      }
    }
  };

  const handleClose = () => {
    stopScanner();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" hideCloseButton>
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              Pindai QR Code
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <div 
              id="qr-reader" 
              className="rounded-lg overflow-hidden border-2 border-primary"
            />
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground">
              Arahkan kamera ke QR Code untuk memulai praktikum
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QRScanner;
