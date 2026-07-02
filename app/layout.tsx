import type { Metadata } from 'next';
import { playfair, cormorant } from './fonts';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { CartProvider } from '@/lib/cart-context';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sole Sisters — Timeless Heels. No Compromise.',
  description: 'Timeless heels. Trendy styles. Under ₹3,000. Designed by women who refused to compromise.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable}`}>
      <body>
        <CartProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
