import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";

export default function SetupPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      <div className="space-y-6">
        <Panel className="p-8 md:p-10">
          <SectionHeading
            eyebrow="Setup"
            title="Firebase and deployment checklist"
            description="Use this page to move from preview mode into the real single-user authenticated deployment."
          />
        </Panel>

        <div className="grid gap-6 md:grid-cols-2">
          <Panel className="space-y-5" subdued>
            <h2 className="font-display text-xl text-white">Environment variables</h2>
            <div className="rounded-xl bg-surface-low p-4 text-sm text-muted-foreground">
              <pre className="overflow-auto whitespace-pre-wrap">
                NEXT_PUBLIC_FIREBASE_API_KEY=...
                {"\n"}
                NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
                {"\n"}
                NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
                {"\n"}
                NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
                {"\n"}
                NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
                {"\n"}
                NEXT_PUBLIC_FIREBASE_APP_ID=...
                {"\n"}
                NEXT_PUBLIC_SITE_URL=https://your-domain.com
              </pre>
            </div>
          </Panel>

          <Panel className="space-y-5" subdued>
            <h2 className="font-display text-xl text-white">Firebase tasks</h2>
            <ol className="space-y-3 text-sm leading-6 text-muted-foreground">
              <li>1. Create a Firebase project.</li>
              <li>2. Enable Email/Password auth.</li>
              <li>3. Create a Firestore database.</li>
              <li>4. Apply the rules in <code>firebase/firestore.rules</code>.</li>
              <li>5. Paste your web config values into <code>.env.local</code>.</li>
            </ol>
          </Panel>
        </div>
      </div>
    </main>
  );
}
