import Link from 'next/link';
import { LiroHeader, LiroNav, Section } from '../nav';

export const metadata = {
  title: 'Liro Terms of Use',
};

export default function LiroTerms() {
  return (
    <>
      <LiroHeader title="Terms of Use" subtitle="The rules for using Liro." updated="December 10, 2026" />
      <main>
        <Section title="Agreement">
          <p>
            By installing or using Liro you agree to these terms. If you don&apos;t agree, don&apos;t use Liro. How Liro
            handles your data is described in the <Link href="/liro/privacy">privacy policy</Link>.
          </p>
        </Section>
        <Section title="The App">
          <p>
            Liro is a personal app that is provided free of charge and is not offered on Google Play. It can change or
            stop being available at any time, without notice.
          </p>
        </Section>
        <Section title="Not Medical Advice">
          <p>
            Liro helps you keep track of medications, appointments and health data. It does not give medical advice and
            is not a medical device. Reminders can be late or missed, for example when the phone is off, in battery saver
            or out of storage. Don&apos;t rely on Liro alone for anything where a missed dose or appointment could harm
            you. Always follow the advice of your doctor or pharmacist.
          </p>
        </Section>
        <Section title="Your Data and Backups">
          <p>
            Your data stays on your phone and you are responsible for it. Backups are encrypted with a passphrase only you
            know. If you lose the passphrase, your backups cannot be restored by anyone. Keep your own backups of anything
            you can&apos;t afford to lose.
          </p>
        </Section>
        <Section title="Google Drive">
          <p>
            If you connect Google Drive, your use of Drive is also covered by Google&apos;s terms. Backups count toward
            your Drive storage, and you can delete them at any time.
          </p>
        </Section>
        <Section title="Acceptable Use">
          <p>
            Use Liro only for lawful purposes and only for your own information or information you have the right to
            store. Don&apos;t try to break, reverse engineer or misuse the app or the services it connects to.
          </p>
        </Section>
        <Section title="No Warranty">
          <p>
            Liro is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, express or
            implied, including fitness for a particular purpose, accuracy and uninterrupted operation.
          </p>
        </Section>
        <Section title="Limitation of Liability">
          <p>
            To the fullest extent the law allows, the developer of Liro is not liable for any indirect, incidental or
            consequential damages, or for loss of data, arising from your use of or inability to use Liro.
          </p>
        </Section>
        <Section title="Changes">
          <p>
            These terms can change. The date at the top shows when they last changed. Using Liro after a change means you
            accept the new terms.
          </p>
        </Section>
        <Section title="Contact">
          <p>
            Questions about these terms: write to the support email shown on Google&apos;s consent screen when you
            connect Liro to Google Drive.
          </p>
        </Section>
        <LiroNav current="/liro/terms" />
      </main>
    </>
  );
}
