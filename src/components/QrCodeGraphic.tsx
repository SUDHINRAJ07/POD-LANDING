import React, { useMemo } from 'react';
import QRCode from 'qrcode';

interface QrCodeGraphicProps {
  value: string;
  size?: number;
}

export const QrCodeGraphic: React.FC<QrCodeGraphicProps> = ({ value, size = 104 }) => {
  const { modulesCount, pathData } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const parts: string[] = [];

    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (qr.modules.get(r, c)) {
          parts.push(`M${c},${r}h1v1h-1z`);
        }
      }
    }

    return {
      modulesCount: count,
      pathData: parts.join(''),
    };
  }, [value]);

  const quietZone = 2;
  const totalView = modulesCount + quietZone * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-${quietZone} -${quietZone} ${totalView} ${totalView}`}
      role="img"
      aria-label="UPI payment QR code"
      className="rounded-lg bg-white border border-neutral-200 shadow-2xs shrink-0"
      shapeRendering="crispEdges"
    >
      <rect x={-quietZone} y={-quietZone} width={totalView} height={totalView} fill="#ffffff" />
      <path d={pathData} fill="#141416" />
    </svg>
  );
};
