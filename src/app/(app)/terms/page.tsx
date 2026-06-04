export const metadata = {
  title: "Terms of Service | Snaptio",
  description: "Terms of Service for Snaptio video downloader",
};

export default function TermsPage() {
  return (
    <div className="container max-w-4xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-serif font-bold mb-8">Terms of Service</h1>
      
      <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
        <p className="text-lg">Last updated: June 2026</p>
        
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">1. Terms</h2>
          <p>By accessing the website at Snaptio, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">2. Use License</h2>
          <p>Snaptio provides a service that allows users to download publicly available media. You agree to use this service only for your personal, non-commercial use, and you will not use it to download copyrighted material without permission from the copyright owner.</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>You must not use the service for any illegal or unauthorized purpose.</li>
            <li>You must not attempt to hack, destabilize, or abuse the Snaptio API.</li>
            <li>You are solely responsible for the media you choose to download.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">3. Disclaimer</h2>
          <p>The materials on Snaptio's website are provided on an 'as is' basis. Snaptio makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">4. Limitations</h2>
          <p>In no event shall Snaptio or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Snaptio's website.</p>
        </section>
      </div>
    </div>
  );
}
