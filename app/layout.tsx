import type {Metadata} from 'next';
import { Outfit, Playfair_Display, Yantramanav } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' });
const yantramanav = Yantramanav({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-hindi',
});

export const metadata: Metadata = {
  title: 'Mithila Idol | मिथिला का पहला Singing Talent Show',
  description:
    'Mithila Idol is a digital singing talent platform dedicated to discovering, promoting and empowering talented singers from Mithila and beyond.',
  openGraph: {
    title: 'Mithila Idol | मिथिला का पहला Singing Talent Show',
    description:
      'Mithila Idol is a digital singing talent platform dedicated to discovering, promoting and empowering talented singers from Mithila and beyond.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="hi" className={`${outfit.variable} ${playfair.variable} ${yantramanav.variable}`}>
      <body className="bg-bg-dark text-gray-100 font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
