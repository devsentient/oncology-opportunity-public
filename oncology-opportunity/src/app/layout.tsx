import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oncology Opportunity | Medisolv',
  description: 'Market intelligence and product-roadmap prioritization for Medisolv oncology expansion.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
