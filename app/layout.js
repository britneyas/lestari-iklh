import './globals.css';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';

const head = Fraunces({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: 'Lestari | Baca bumi, kabupaten demi kabupaten',
  description: 'Peta dan analisis Indeks Kualitas Lingkungan Hidup (IKLH) 514 kabupaten/kota di Indonesia, 2021 sampai 2025.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={head.variable + ' ' + body.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
