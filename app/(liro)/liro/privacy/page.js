import { LiroHeader, LiroNav, Section } from '../nav';

export const metadata = {
  title: 'Liro Privacy Policy',
};

export default function LiroPrivacy() {
  return (
    <>
      <LiroHeader title="Privacy Policy" subtitle="What Liro stores and sends." updated="December 25, 2026" />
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
            <li>
              if you turn on Sync With Another Phone, create a &quot;Liro Sync&quot; folder, upload one encrypted file per
              phone to it, download the other phone&apos;s file, and replace or remove its own,
            </li>
            <li>read your Google account&apos;s email address to show which account is connected.</li>
          </ul>
          <p>
            Liro cannot see or change any other file in your Drive. Backups are encrypted on your phone with a passphrase
            only you know before they are uploaded, so their contents cannot be read in Drive. Sync files are encrypted the
            same way. They hold a full copy of your Liro data and the settings that sync between phones, and only phones
            that know your backup passphrase can open them. Your email address is kept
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
            backups and to keep your own phones in sync. It is not used for advertising, not sold, not used to train AI models, and not read by people.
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
        <Section title="Optional Online Features">
          <p>
            Each of these is off until you turn it on in Liro&apos;s settings, and most need an API key from your own
            account with that service. Liro sends the request straight from your phone to the service, using your key.
            Keys are stored encrypted on the phone and are never included in backups. Each service handles what it
            receives under its own privacy policy and your account terms with it.
          </p>
          <ul>
            <li>
              <strong>AI (Claude by Anthropic, Gemini by Google, or OpenAI):</strong> AI always runs on the provider you
              choose, not on your phone. When AI is on, Liro sends that provider the text each feature needs. The daily
              briefing sends that day&apos;s overview, such as appointments, tasks and habits. The weekly recap sends
              that week&apos;s summary. Medications, doses and refills are never sent. Tags, drafts and rewording send the text you are
              working on. The briefing is written once a day just after midnight, even if you don&apos;t open Liro.
              Written briefings and recaps are kept encrypted on the phone and deleted when you turn AI off. On
              Gemini&apos;s free tier, Google may use requests to improve its products.
            </li>
            <li>
              <strong>Weather (Pirate Weather) and air quality (Open-Meteo):</strong> the place you set, or your
              phone&apos;s location rounded to about 10 km.
            </li>
            <li>
              <strong>Travel time (Google Routes):</strong> your phone&apos;s location rounded to about 100 m and the
              place of your next appointments.
            </li>
            <li>
              <strong>Medication lookup (openFDA):</strong> the medication name you look up, only when you tap to look it
              up.
            </li>
          </ul>
        </Section>
        <Section title="Other Services">
          <p>
            If you allow it, Liro reads and writes Health Connect, your calendar and your contacts on the phone, and reads
            your call log, text messages and messaging notifications to note when you last talked to someone. That data
            stays on the phone. The Liro watch app talks only to your phone over Bluetooth or local Wi-Fi and makes no
            internet requests of its own.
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
