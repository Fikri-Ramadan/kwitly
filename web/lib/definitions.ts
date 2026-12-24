import { Box, LayoutDashboard, RefreshCw, SquareText, UsersRound } from 'lucide-react';
import { ClientDetails, ProductDetails } from './types';

export const NAV_LINKS = [
  { label: 'Fitur', href: '/#fitur' },
  { label: 'Cara Kerja', href: '/#cara-kerja' },
  { label: 'FAQ', href: '/#faq' },
];

export const SIDE_LINKS = [
  { label: 'Dashboard', href: '/dashboard', Icon: LayoutDashboard },
  { label: 'Invoice', href: '/dashboard/invoices', Icon: SquareText },
  { label: 'Klien', href: '/dashboard/clients', Icon: UsersRound },
  { label: 'Produk & Kategori', href: '/dashboard/products', Icon: Box },
  { label: 'Recurring', href: '/dashboard/recurring', Icon: RefreshCw },
];

export enum TokenError {
  INVALID_OR_EXPIRED = 'invalid_or_expired',
  SERVER_ERROR = 'server_error',
  MISSING_TOKEN = 'missing_token'
}

export const tokenErrorMessage = {
  invalid_or_expired: 'Tautan masuk tidak valid atau sudah kedaluwarsa. Silakan kirim ulang tautan baru.',
  server_error: 'Terjadi gangguan pada server saat memverifikasi tautan. Silakan coba beberapa saat lagi.',
  missing_token: 'Tautan verifikasi tidak lengkap. Pastikan Anda membuka tautan langsung dari email Anda.',
} as const;

export const AVATAR_COLOR_PALETTE = [
  { bg: 'bg-teal-100', text: 'text-teal-800' },
  { bg: 'bg-emerald-100', text: 'text-emerald-800' },
  { bg: 'bg-sky-100', text: 'text-sky-800' },
  { bg: 'bg-indigo-100', text: 'text-indigo-800' },
  { bg: 'bg-violet-100', text: 'text-violet-800' },
  { bg: 'bg-amber-100', text: 'text-amber-800' },
  { bg: 'bg-rose-100', text: 'text-rose-800' },
  { bg: 'bg-cyan-100', text: 'text-cyan-800' },
] as const;

export const dateOptions = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
} as const;

export const DummyClient: ClientDetails[] = [
  {
    id: 'Client-1',
    name: 'PT Maju Terus',
    email: 'finance@majuterus.co.id',
    paymentTermDays: 7,
    paymentMethod: 'Transfer Bank BRI',
  },
  {
    id: 'Client-2',
    name: 'PT Karya Nusantara',
    email: 'billing@karyanusantara.id',
    paymentTermDays: 14,
    // paymentMethod: 'Transfer Bank BCA',
  },
  {
    id: 'Client-3',
    name: 'CV Sumber Rejeki Abadi',
    email: 'admin@sumberrejeki.co.id',
    paymentTermDays: 30,
    paymentMethod: 'Transfer Bank Mandiri',
  },
  {
    id: 'Client-4',
    name: 'PT Teknologi Cerdas Indonesia',
    email: 'ap@teknologicerdas.com',
    paymentTermDays: 14,
    paymentMethod: 'Virtual Account BCA',
  },
  {
    id: 'Client-5',
    name: 'PT Sinar Harapan Jaya',
    email: 'finance@sinarharapan.co.id',
    paymentTermDays: 7,
    paymentMethod: 'Transfer Bank BNI',
  },
  {
    id: 'Client-6',
    name: 'CV Kreatif Digital Studio',
    email: 'hello@kreatifdigital.id',
    paymentTermDays: 7,
    paymentMethod: 'QRIS',
  },
  {
    id: 'Client-7',
    name: 'PT Global Logistik Utama',
    email: 'invoice@globallogistik.co.id',
    paymentTermDays: 30,
    paymentMethod: 'Transfer Bank Mandiri',
  },
  {
    id: 'Client-8',
    name: 'PT Mitra Sejahtera Bersama',
    email: 'keuangan@mitrasejahtera.id',
    paymentTermDays: 14,
    paymentMethod: 'Transfer Bank BRI',
  },
  {
    id: 'Client-9',
    name: 'CV Bintang Timur Mandiri',
    email: 'finance@bintangtimur.co.id',
    paymentTermDays: 7,
    paymentMethod: 'Transfer Bank BCA',
  },
  {
    id: 'Client-10',
    name: 'PT Andalan Prima Solusi',
    email: 'accounting@andalanprima.com',
    paymentTermDays: 30,
    paymentMethod: 'Virtual Account Mandiri',
  },
]

export const DummyProduct: ProductDetails[] = [
  // Kategori 1: Jasa (2 produk)
  {
    id: 'product-1',
    name: 'Hack Nasa with html',
    price: 1_000_000,
    description: 'hacking nasa with only HTML XD',
    category: {
      id: 'category-1',
      name: 'Jasa',
    },
  },
  {
    id: 'product-2',
    name: 'Jasa Pembuatan Landing Page',
    price: 2_500_000,
    description: 'Desain dan slicing UI responsif menggunakan Next.js & Tailwind CSS',
    category: {
      id: 'category-1',
      name: 'Jasa',
    },
  },

  // Kategori 2: Produk Digital (2 produk)
  {
    id: 'product-3',
    name: 'Template Dashboard Admin Pro',
    price: 450_000,
    description: 'Source code lengkap dashboard manajemen invoice siap pakai',
    category: {
      id: 'category-2',
      name: 'Produk Digital',
    },
  },
  {
    id: 'product-4',
    name: 'UI Kit Komponen React',
    price: 300_000,
    description: 'Kumpulan 50+ komponen reusable berbasis TypeScript',
    category: {
      id: 'category-2',
      name: 'Produk Digital',
    },
  },

  // Kategori 3: Konsultasi (1 produk)
  {
    id: 'product-5',
    name: 'Audit Performa & Keamanan Web',
    price: 1_500_000,
    description: 'Pengecekan menyeluruh kecepatan aplikasi dan celah keamanan API',
    category: {
      id: 'category-3',
      name: 'Konsultasi',
    },
  },
];
