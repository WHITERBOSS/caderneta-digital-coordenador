import './globals.css';
import Boot from '../components/Boot';

export const metadata = { title: 'Caderneta Digital do Coordenador de Turno' };
export const viewport = { width: 'device-width', initialScale: 1 };

export default function Layout({ children }) {
  return (
    <html lang="pt">
      <body>
        <Boot />
        {children}
      </body>
    </html>
  );
}
