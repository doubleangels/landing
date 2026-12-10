import { LiroHeader, LiroNav, Section } from './nav';

export default function Liro() {
  return (
    <>
      <LiroHeader title="Liro" subtitle="A private Android app for your everyday life." />
      <main>
        <Section title="About">
          <p>
            Liro keeps track of medications, appointments, tasks, health, people and documents. Everything is kept on
            your phone in an encrypted database. There are no accounts, ads or analytics.
          </p>
          <p>Liro is a personal app and is not offered on Google Play.</p>
        </Section>
        <Section title="Google Drive Backups">
          <p>
            If you connect Google Drive, Liro uploads its daily automatic backups to a &quot;Liro Backups&quot; folder in
            your Drive. Each backup is encrypted on your phone with your passphrase before it is uploaded. Liro uses the{' '}
            <code>drive.file</code> permission, so it can only see the files it made, not the rest of your Drive.
          </p>
        </Section>
        <LiroNav current="/liro" />
      </main>
    </>
  );
}
