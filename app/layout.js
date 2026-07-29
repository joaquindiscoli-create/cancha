import './globals.css';

export const metadata = {
  title: 'cancha — reservá tu cancha',
  description: 'Reservá canchas de fútbol, pádel, tenis y básquet cerca tuyo.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="nav">
          <a href="/" className="logo">● cancha</a>
          <a href="/publicar" className="nav-link">Publicar mi cancha</a>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
