import { useEffect, useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/Components/ui/dialog';
import { Button } from '@/Components/ui/button';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, RefreshCw, AlertCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

interface QRScannerModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function QRScannerModal({ isOpen, onClose }: QRScannerModalProps) {
    const [hasCamera, setHasCamera] = useState<boolean>(true);
    const [cameras, setCameras] = useState<any[]>([]);
    const [currentCameraId, setCurrentCameraId] = useState<string>('');
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const [errorMsg, setErrorMsg] = useState<string>('');
    const scannerRef = useRef<Html5Qrcode | null>(null);

    useEffect(() => {
        if (isOpen) {
            setErrorMsg('');
            // Ensure the container is rendered before initializing
            setTimeout(() => {
                Html5Qrcode.getCameras().then(devices => {
                    if (devices && devices.length) {
                        setCameras(devices);
                        // Default to back camera if available, else first camera
                        const backCamera = devices.find(d => d.label.toLowerCase().includes('back'));
                        const cameraId = backCamera ? backCamera.id : devices[0].id;
                        setCurrentCameraId(cameraId);
                        startScanner(cameraId);
                    } else {
                        setHasCamera(false);
                    }
                }).catch(err => {
                    console.error('Error getting cameras', err);
                    setHasCamera(false);
                });
            }, 100);
        } else {
            stopScanner();
        }

        return () => stopScanner();
    }, [isOpen]);

    const startScanner = (cameraId: string) => {
        if (scannerRef.current) {
            scannerRef.current.stop().then(() => {
                scannerRef.current?.clear();
                initializeScanner(cameraId);
            }).catch(e => console.error("Failed to stop existing scanner", e));
        } else {
            initializeScanner(cameraId);
        }
    };

    const initializeScanner = (cameraId: string) => {
        try {
            const html5QrCode = new Html5Qrcode("reader");
            scannerRef.current = html5QrCode;

            html5QrCode.start(
                cameraId,
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                },
                (decodedText) => {
                    // Success callback
                    handleSuccessfulScan(decodedText);
                },
                (errorMessage) => {
                    // Ignore decoding errors as they happen constantly during scanning
                }
            ).then(() => {
                setIsScanning(true);
            }).catch((err) => {
                console.error("Scanner failed to start", err);
                setErrorMsg("Gagal mengaktifkan kamera. Pastikan izin kamera diberikan.");
            });
        } catch (e) {
            console.error(e);
        }
    };

    const stopScanner = () => {
        if (scannerRef.current && isScanning) {
            scannerRef.current.stop().then(() => {
                scannerRef.current?.clear();
                scannerRef.current = null;
                setIsScanning(false);
            }).catch((err) => {
                console.error("Failed to clear scanner", err);
            });
        }
    };

    const switchCamera = () => {
        if (cameras.length > 1) {
            const currentIndex = cameras.findIndex(c => c.id === currentCameraId);
            const nextIndex = (currentIndex + 1) % cameras.length;
            const nextCameraId = cameras[nextIndex].id;
            setCurrentCameraId(nextCameraId);
            startScanner(nextCameraId);
        }
    };

    const handleSuccessfulScan = (decodedText: string) => {
        try {
            const scannedUrl = new URL(decodedText);
            const appUrl = new URL(window.location.origin);

            if (scannedUrl.origin === appUrl.origin) {
                stopScanner();
                toast.success('QR Code berhasil dipindai!');
                window.location.href = decodedText;
            } else {
                setErrorMsg('Hanya menerima QR Code dari K3 Lab Polban.');
                toast.error('QR Code tidak valid!');
            }
        } catch (e) {
            setErrorMsg('Format QR Code tidak valid atau bukan berupa URL.');
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Camera className="w-5 h-5 text-primary" />
                        Pindai QR Code
                    </DialogTitle>
                </DialogHeader>

                <div className="flex flex-col items-center justify-center p-4">
                    {!hasCamera ? (
                        <div className="text-center p-6 text-red-500 flex flex-col items-center gap-3">
                            <XCircle className="w-12 h-12" />
                            <p>Kamera tidak ditemukan atau izin tidak diberikan.</p>
                        </div>
                    ) : (
                        <>
                            <div 
                                id="reader" 
                                className="w-full max-w-[300px] overflow-hidden rounded-xl shadow-inner border-2 border-gray-100 dark:border-gray-800"
                            ></div>

                            {errorMsg && (
                                <div className="mt-4 p-3 w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-center gap-2 border border-red-100 dark:border-red-800">
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    {errorMsg}
                                </div>
                            )}

                            {cameras.length > 1 && (
                                <Button 
                                    variant="outline" 
                                    onClick={switchCamera}
                                    className="mt-6 flex items-center gap-2"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Balik Kamera
                                </Button>
                            )}
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
