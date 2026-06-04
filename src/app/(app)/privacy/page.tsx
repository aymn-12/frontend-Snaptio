export const metadata = {
  title: "Privacy Policy | Snaptio",
  description: "Privacy Policy for Snaptio video downloader",
};

export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-serif font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
        <p className="text-lg">Last updated: June 2026</p>
        
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
          <p>Welcome to Snaptio. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">2. The Data We Collect</h2>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
            <li><strong>Contact Data</strong> includes email address.</li>
            <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version.</li>
            <li><strong>Usage Data</strong> includes information about how you use our website and services, specifically the history of videos you download.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Data</h2>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., providing download services).</li>
            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
          <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. We use enterprise-grade encryption and secure database structures.</p>
        </section>
      </div>
    </div>
  );
}
