import { useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download, Printer, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { asset } from '../lib/asset';

const LOVBITES_QR_LOGO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">' +
      '<rect width="64" height="64" rx="18" fill="#EB0029"/>' +
      '<path d="M47 25.5C47 20.2 42.8 16 37.6 16C34.4 16 31.6 17.6 30.2 20C28.8 17.6 26 16 22.8 16C17.6 16 13.4 20.2 13.4 25.5C13.4 34.8 30.2 46 30.2 46C30.2 46 47 34.8 47 25.5Z" fill="#FFFFFF" transform="translate(1.8 1)"/>' +
      '</svg>'
  );

export function QRCodeGenerator() {
  const envUrl = import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined;
  const defaultBase =
    envUrl && envUrl.trim().length > 0 ? envUrl.trim().replace(/\/+$/, '') : window.location.origin;

  const [baseUrl, setBaseUrl] = useState(defaultBase);
  const svgWrapperRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);

  const cleanBase = baseUrl.trim().replace(/\/+$/, '') || window.location.origin;
  const menuUrl = `${cleanBase}/menu`;
  const isLocalhost =
    cleanBase.includes('localhost') || cleanBase.includes('127.0.0.1') || cleanBase.includes('0.0.0.0');

  const handleDownloadPNG = () => {
    const canvas = canvasWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = 'lovbites-menu-qr.png';
    link.click();
  };

  const handleDownloadSVG = () => {
    const svg = svgWrapperRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lovbites-menu-qr.svg';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Controls (Hidden when printing) */}
      <div className="no-print bg-white rounded-[28px] p-6 sm:p-8 shadow-warm-card border border-[#FFFAF5] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
              QR Print Kit
            </span>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#010F1C] mt-2">
              LovBites Menu QR Generator
            </h1>
            <p className="text-sm text-[#5C6574] mt-1">
              Download high-resolution PNG/SVG QR codes or print an A4 portrait table/counter poster.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadPNG}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#EB0029] hover:bg-[#c90023] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
            <button
              type="button"
              onClick={handleDownloadSVG}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#010F1C] hover:bg-[#FC791A] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              Download SVG
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] hover:text-[#EB0029] text-sm font-semibold cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print A4 Poster
            </button>
          </div>
        </div>

        {/* Production URL Configuration */}
        <div className="pt-4 border-t border-[#F4F1EA] space-y-2">
          <label htmlFor="qr-domain-input" className="block text-xs font-bold uppercase tracking-wider text-[#5C6574]">
            Destination Base URL (set VITE_PUBLIC_SITE_URL in .env for production)
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="qr-domain-input"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://lovbites.in"
              className="flex-1 px-4 py-3 rounded-[12px] bg-[#F4F1EA] text-[#010F1C] text-sm font-medium border border-[#EAE4D8] focus:outline-none focus:border-[#EB0029]"
            />
            <a
              href={menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-[12px] bg-white border border-[#EAE4D8] text-sm font-semibold text-[#010F1C] hover:text-[#EB0029]"
            >
              Test /menu
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {isLocalhost ? (
            <p className="flex items-center gap-2 text-xs text-[#B45309] bg-[#FEF3C7] px-3.5 py-2 rounded-[10px]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Currently pointing to localhost ({menuUrl}). Before printing final table cards, replace
              with your live production domain (e.g. https://lovbites.in).
            </p>
          ) : (
            <p className="flex items-center gap-2 text-xs text-[#15803D] bg-[#DCFCE7] px-3.5 py-2 rounded-[10px]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              QR destination: {menuUrl}
            </p>
          )}
        </div>
      </div>

      {/* Hidden high-res 1024px Canvas for PNG export */}
      <div ref={canvasWrapperRef} className="hidden" aria-hidden="true">
        <QRCodeCanvas
          value={menuUrl}
          size={1024}
          bgColor="#FFFFFF"
          fgColor="#000000"
          level="H"
          includeMargin={true}
          imageSettings={{
            src: LOVBITES_QR_LOGO,
            height: 196,
            width: 196,
            excavate: true,
          }}
        />
      </div>

      {/* A4 Portrait Printable Poster */}
      <div className="print-poster bg-white rounded-[36px] p-8 sm:p-14 shadow-warm-elevated border border-[#FFFAF5] max-w-[680px] mx-auto text-center space-y-8">
        <div className="flex justify-center">
          <img
            src={asset('/images/logo/lovbites-logo.svg')}
            alt="LovBites Café & Kitchen"
            className="h-14 sm:h-16 w-auto"
          />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-widest">
            Digital Menu
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-[#010F1C] tracking-tight">
            SCAN TO VIEW OUR MENU
          </h2>
          <p className="text-base sm:text-lg text-[#5C6574]">Freshly made. Ready to enjoy.</p>
        </div>

        {/* Clean Black-on-White QR Code with LovBites center emblem & quiet zone */}
        <div className="inline-flex flex-col items-center gap-3 p-5 sm:p-6 rounded-[32px] bg-[#F4F1EA] border-2 border-[#EB0029]/20 shadow-warm-card">
          <div
            ref={svgWrapperRef}
            className="p-4 rounded-[22px] bg-white shadow-sm"
          >
            <QRCodeSVG
              value={menuUrl}
              size={272}
              bgColor="#FFFFFF"
              fgColor="#000000"
              level="H"
              includeMargin={true}
              imageSettings={{
                src: LOVBITES_QR_LOGO,
                height: 54,
                width: 54,
                excavate: true,
              }}
            />
          </div>
          <span className="font-display font-black text-xs tracking-[0.2em] uppercase text-[#EB0029]">
            L♥VBITES · DHANBAD
          </span>
        </div>

        <div className="space-y-1.5 pt-2">
          <p className="font-display font-bold text-sm text-[#010F1C]">
            Point your phone camera at the QR code
          </p>
          <p className="text-xs text-[#666666]">{BUSINESS_INFO.fullAddress}</p>
          <p className="text-xs font-medium text-[#FC791A]">
            {BUSINESS_INFO.phoneDisplay} · Open {BUSINESS_INFO.hoursDisplay}
          </p>
        </div>
      </div>
    </div>
  );
}
