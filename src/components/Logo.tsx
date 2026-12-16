export function Logo({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <img
      src="/images/logo-mc.png"
      alt="Matheus Campos MC monogram logo"
      className={`block object-contain ${className} w-auto!`}
    />
  );
}
