'use client';
import Image from 'next/image';
import Link from 'next/link';
import LightBeam from './LightBeam';

const Footer = () => {
  return (
    <footer className="relative bg-gn-background text-white py-12 md:py-16 overflow-hidden">
      <LightBeam />
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div>
            <Link href="/">
              <Image
                src="/logo-bg-dark.png"
                alt="GEN CLOUDS"
                width={120}
                height={32}
                className="mb-6"
                style={{ height: 'auto' }}
              />
            </Link>
            <p className="text-sm text-gray-200 leading-relaxed">
              GEN CLOUDS is a subsidiary of Experts Cloud Private Limited. We specialize in providing comprehensive cloud services, ensuring
              that your business operates with efficiency, scalability, and security.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xl font-bold mb-4">Pages</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xl font-bold mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/faqs" className="text-gray-400 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/support-center" className="text-gray-400 hover:text-white transition-colors">
                  Support Center
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-gray-400 hover:text-white transition-colors">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <div className="space-y-4 text-gray-400">
              <div>
                <p className="text-white font-semibold mb-2">United States</p>
                <ul className="space-y-1 text-sm">
                  <li>701 E Franklin Street</li>
                  <li>Suite 105 1796</li>
                  <li>Richmond, VA 23219</li>
                  <li>+1 938 240 3969</li>
                </ul>
              </div>
              <div>
                <p className="text-white font-semibold mb-2">Pakistan</p>
                <ul className="space-y-1 text-sm">
                  <li>Barki Road Green City</li>
                  <li>Lahore, Pakistan</li>
                  <li>+92 334 7681921</li>
                </ul>
              </div>
              <div>
                <Link href="mailto:info@genclouds.com" className="hover:text-white transition-colors">
                  info@genclouds.com
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-6 mt-10 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-400">
            © 2025 <span className="font-bold text-white">Gen Clouds</span> – All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
