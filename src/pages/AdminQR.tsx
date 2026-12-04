import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { QRCodeGenerator } from '../components/QRCodeGenerator';

export function AdminQR() {
  useEffect(() => {
    document.title = 'QR Code & Print Kit — LovBites Café & Kitchen';
  }, []);

  return (
    <main className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="no-print">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C6574] hover:text-[#EB0029] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Digital Menu
          </Link>
        </div>

        <QRCodeGenerator />
      </div>
    </main>
  );
}
