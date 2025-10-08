export default function FaqsPage() {
  const faqs = [
    {
      question: 'What services does GenClouds offer?',
      answer: 'GenClouds offers cloud migration, infrastructure management, DevOps, security, compliance, and cloud cost optimization services.'
    },
    {
      question: 'How can I contact GenClouds support?',
      answer: 'You can contact us via our Contact page, email info@genclouds.com, or call our support numbers listed on the Contact page.'
    },
    {
      question: 'Where are GenClouds offices located?',
      answer: 'We have offices in the United States (Richmond, VA) and Pakistan (Lahore). See our Contact page for details.'
    },
    {
      question: 'Is my data secure with GenClouds?',
      answer: 'Yes, we follow industry best practices for cloud security and compliance to keep your data safe.'
    },
    {
      question: 'How do I get started with GenClouds?',
      answer: 'Simply reach out via our Contact page or book a meeting with our advisors to discuss your needs.'
    }
  ];
  return (
    <main className="min-h-screen bg-[#f9fafb] py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400">FAQs</h1>
        <div className="space-y-8">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-2 text-gn-primary">{faq.question}</h2>
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 