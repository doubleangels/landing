import Link from 'next/link';

export default function Liro() {
  return (
    <>
      <img src="/liro/logo.png" alt="Liro logo" />
      <h1>Liro</h1>
      <p>
        Liro is a private Android app for medications, appointments, tasks, health, people and documents. Everything is
        kept on your phone in an encrypted database. There are no accounts, ads or analytics.
      </p>
      <h2>Google Drive backups</h2>
      <p>
        If you connect Google Drive, Liro uploads its daily automatic backups to a &quot;Liro Backups&quot; folder in your
        Drive. Each backup is encrypted on your phone with your passphrase before it is uploaded. Liro uses the drive.file
        permission, so it can only see the files it made, not the rest of your Drive.
      </p>
      <p>Liro is a personal app and is not offered on Google Play.</p>
      <footer>
        <Link href="/liro/privacy">Privacy policy</Link>
      </footer>
    </>
  );
}
