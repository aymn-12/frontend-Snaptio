export const metadata = {
  title: "DMCA Policy | Snaptio",
  description: "Digital Millennium Copyright Act Policy for Snaptio",
};

export default function DMCAPage() {
  return (
    <div className="container max-w-4xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-serif font-bold mb-8">DMCA Policy</h1>
      
      <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
        <p className="text-lg">Last updated: June 2026</p>
        
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">1. DMCA Notice</h2>
          <p>Snaptio respects the intellectual property rights of others. In accordance with the Digital Millennium Copyright Act (DMCA) and other applicable laws, we have adopted a policy of terminating, in appropriate circumstances and at our sole discretion, users who are deemed to be repeat infringers.</p>
          <p className="mt-4">Please note that Snaptio does not host any media files. We simply act as a proxy tool to allow users to download content that is publicly accessible on third-party platforms. However, if you believe that any material downloaded via our service infringes upon any copyright which you own or control, you may file a notification of such infringement with our Designated Agent.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">2. Filing a Complaint</h2>
          <p>To file a notice of infringing material, please provide a written communication containing the following details:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
            <li>Identification of the copyrighted work claimed to have been infringed.</li>
            <li>Identification of the material that is claimed to be infringing or to be the subject of infringing activity and that is to be removed.</li>
            <li>Information reasonably sufficient to permit us to contact the complaining party, such as an address, telephone number, and, if available, an electronic mail address.</li>
            <li>A statement that the complaining party has a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
          </ul>
        </section>


      </div>
    </div>
  );
}
