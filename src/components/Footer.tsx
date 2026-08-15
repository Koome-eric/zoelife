import Link from "next/link";
import { Leaf, Phone, Mail, MapPin, Clock } from "lucide-react";
import { businessInfo } from "@/lib/content";

function FacebookIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-pine text-mist">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zest text-pine">
                <Leaf size={18} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Zoelife Enterprises
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist/70">
              {businessInfo.tagline} Manufacturing trusted cleaning products
              and delivering professional cleaning services across Kiambu and
              Nairobi.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zest-light">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mist/75">
              <li><Link href="/products" className="focus-ring hover:text-white">Products</Link></li>
              <li><Link href="/services" className="focus-ring hover:text-white">Services</Link></li>
              <li><Link href="/booking" className="focus-ring hover:text-white">Book a Service</Link></li>
              <li><Link href="/about" className="focus-ring hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="focus-ring hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zest-light">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mist/75">
              <li><Link href="/products?category=toilet-care" className="focus-ring hover:text-white">Toilet Care</Link></li>
              <li><Link href="/products?category=floor-tile" className="focus-ring hover:text-white">Floor & Tile</Link></li>
              <li><Link href="/products?category=disinfectants-sanitizers" className="focus-ring hover:text-white">Disinfectants</Link></li>
              <li><Link href="/products?category=laundry-care" className="focus-ring hover:text-white">Laundry Care</Link></li>
              <li><Link href="/products?category=hand-home-care" className="focus-ring hover:text-white">Hand & Home Care</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zest-light">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-mist/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-zest-light" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-zest-light" />
                <a href={`tel:${businessInfo.phoneIntl}`} className="focus-ring hover:text-white">{businessInfo.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-zest-light" />
                <a href={`mailto:${businessInfo.email}`} className="focus-ring hover:text-white">{businessInfo.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="shrink-0 text-zest-light" />
                <span>{businessInfo.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FacebookIcon size={16} className="shrink-0 text-zest-light" />
                <a href={businessInfo.facebook} target="_blank" rel="noopener noreferrer" className="focus-ring hover:text-white">Zoelife Enterprises</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-mist/50 md:flex-row">
          <p>© {new Date().getFullYear()} Zoelife Enterprises. All rights reserved.</p>
          <p className="font-mono">Clean Places. Better Lives.</p>
        </div>
      </div>
    </footer>
  );
}
