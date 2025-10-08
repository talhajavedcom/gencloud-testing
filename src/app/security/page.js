export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-[#f9fafb] py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400">Security</h1>
        <p className="text-lg text-gray-700 mb-8 text-center">At GenClouds, security is our top priority. We are committed to protecting your data and ensuring compliance with industry standards.</p>
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Our Security Practices</h2>
            <p>We implement multi-layered security controls, regular audits, and continuous monitoring to safeguard your cloud infrastructure.</p>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Compliance</h2>
            <p>GenClouds adheres to global compliance standards such as GDPR, ISO 27001, and SOC 2 to ensure your data is handled responsibly.</p>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Data Protection</h2>
            <p>Your data is encrypted in transit and at rest. We use best-in-class technologies and practices to keep your information safe from threats.</p>
          </section>
        </div>
      </div>
    </main>
  );
} 