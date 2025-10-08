export default function SupportCenterPage() {
  return (
    <main className="min-h-screen bg-[#f9fafb] py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400">Support Center</h1>
        <p className="text-lg text-gray-700 mb-8 text-center">Welcome to the GenClouds Support Center. Here you can find resources, contact support, and get help with common issues.</p>
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Contact Support</h2>
            <p>Email: <a href="mailto:info@genclouds.com" className="text-gn-primary underline">info@genclouds.com</a></p>
            <p>Phone (US): +1 938 240 3969</p>
            <p>Phone (PK): +92 334 7681921</p>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Documentation</h2>
            <p>Visit our <a href="/docs" className="text-gn-primary underline">Documentation</a> for guides, API references, and best practices.</p>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-gn-primary">Troubleshooting Tips</h2>
            <ul className="list-disc pl-6 text-gray-700">
              <li>Check your internet connection and firewall settings.</li>
              <li>Review our documentation for setup and configuration help.</li>
              <li>Contact support if you encounter persistent issues.</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
} 