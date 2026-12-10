import Link from 'next/link';

const pages = [
  { href: '/liro', label: 'Liro' },
  { href: '/liro/privacy', label: 'Privacy policy' },
  { href: '/liro/terms', label: 'Terms of use' },
];

export function LiroHeader({ title, subtitle, updated }) {
  return (
    <header className="header">
      <a href="/" className="back">
        &larr; doubleangels
      </a>
      <h1 className="name">{title}</h1>
      <p className="role">{subtitle}</p>
      {updated && <p className="updated">Last updated {updated}.</p>}
    </header>
  );
}

export function LiroNav({ current }) {
  return (
    <section className="section">
      <h2 className="section-title">More</h2>
      <div className="links">
        {pages.map((page) =>
          page.href === current ? (
            <span key={page.href} className="current" aria-current="page">
              {page.label}
            </span>
          ) : (
            <Link key={page.href} href={page.href}>
              {page.label}
            </Link>
          ),
        )}
      </div>
    </section>
  );
}

export function Section({ title, children }) {
  return (
    <section className="section prose">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}
