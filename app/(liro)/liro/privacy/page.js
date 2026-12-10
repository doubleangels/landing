import { LiroHeader, LiroNav, Section } from '../nav';

export const metadata = {
  title: 'Liro Privacy Policy',
};

export default function LiroPrivacy() {
  return (
    <>
      <LiroHeader title="Privacy Policy" subtitle="What Liro stores and sends." updated="December 9, 2026" />
      <main>
        <Section title="What Liro Stores">
          <p>
            Everything you enter in Liro (medications, appointments, tasks, health data, people, journal entries and
            vault items) is stored on your phone in an encrypted database. Liro has no accounts and no server of its own,
            and it does not sell or share your data.
          </p>
        </Section>
        <Section title="Google Drive">
          <p>
            If you choose to connect Google Drive, Liro asks Google for the <code>drive.file</code> permission. With it,
            Liro can:
          </p>
          <ul>
            <li>create a &quot;Liro Backups&quot; folder in your Drive,</li>
            <li>upload encrypted backup files to it, list them, download them to restore, and delete old ones,</li>
            <li>read your Google account&apos;s email address to show which account is connected.</li>
          </ul>
          <p>
            Liro cannot see or change any other file in your Drive. Backups are encrypted on your phone with a passphrase
            only you know before they are uploaded, so their contents cannot be read in Drive. Your email address is kept
            only on your phone. You can disconnect Google Drive in Liro at any time, which withdraws Liro&apos;s access.
            You can also remove access at{' '}
            <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. Backup files you
            already uploaded stay in your Drive until you delete them.
          </p>
          <p>
            Liro&apos;s use and transfer of information received from Google APIs adheres to the{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. Data from Google APIs is used only to store and restore your
            backups. It is not used for advertising, not sold, not used to train AI models, and not read by people.
          </p>
        </Section>
        <Section title="Crash and Error Reports">
          <p>
            Liro sends crash and error reports to Sentry (sentry.io) so problems can be fixed. These reports can include
            device and app details, the IP address, app events, logs, screenshots and screen recordings of the app before
            an error, which may show what was on screen. The vault and app lock screens are never recorded. Reports are
            used only to fix bugs.
          </p>
        </Section>
        <Section title="Other Services">
          <p>
            If you allow it, Liro reads and writes Health Connect, your calendar and your contacts on the phone. That data
            stays on the phone.
          </p>
        </Section>
        <Section title="Contact">
          <p>
            Questions about this policy: write to the support email shown on Google&apos;s consent screen when you
            connect Liro to Google Drive.
          </p>
        </Section>
        <LiroNav current="/liro/privacy" />
      </main>
    </>
  );
}
