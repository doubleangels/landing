import '../../globals.css';

export const metadata = {
  title: 'Liro',
  description: 'A private Android app for medications, appointments, tasks, health, people and documents.',
  icons: { icon: '/liro/logo.png' },
  verification: { google: 'bV9Hj5qjVQkKJa2ieByp7BuMJWe42IGWnuy1y6IZ28g' },
};

export default function LiroLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
