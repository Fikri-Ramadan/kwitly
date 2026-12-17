import Image from "next/image";

interface LogoProps {
  type?: 'light' | 'dark';
  width?: number;
  height?: number;
  logoOnly?: boolean;
}

export default function Logo({ type = 'light', width = 96, height = 32, logoOnly = false }: LogoProps) {
  const src = logoOnly ?
    '/logo.svg' : type === 'light' ?
      '/kwitly-logo.svg' : '/kwitly-logo-dark.svg';

  return (
    <Image
      src={src}
      alt='Kwitly Logo'
      width={width}
      height={height}
      priority
      className="object-contain"
    />
  );
}