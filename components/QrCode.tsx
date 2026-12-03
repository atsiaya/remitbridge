import QRCode from "qrcode";

/** Server-rendered QR code (inline SVG, no client JS). */
export default async function QrCode({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 1,
    width: 176,
    color: { dark: "#0f1411", light: "#ffffff" },
  });
  return (
    <div
      role="img"
      aria-label={label}
      className="size-44 overflow-hidden rounded-2xl border border-line bg-paper p-2 [&>svg]:size-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
