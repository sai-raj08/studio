import { Phone, Mail, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-8 mt-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="font-headline text-xl font-semibold mb-4">Nethra Portfolio</h3>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Nethra Private Limited. All rights reserved.
          </p>
        </div>
        <div>
          <h3 className="font-headline text-xl font-semibold mb-4">Contact</h3>
          <ul className="space-y-2">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Phone className="w-4 h-4" />
              <span>123-456-7891</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@nethra.co" className="hover:text-primary">info@nethra.co</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-4">
            <Link href="#" className="text-secondary-foreground hover:text-primary">
              <Twitter className="w-6 h-6" />
            </Link>
            <Link href="#" className="text-secondary-foreground hover:text-primary">
              <Linkedin className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
