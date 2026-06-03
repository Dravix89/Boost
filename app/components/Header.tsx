'use client';

import { useState, useEffect } from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navigation = [
   { name: 'Accueil',   href: '/',        icon: '/icon-home.png' },
  { name: 'Nos Cours', href: '/cours',    icon: '/icon-cours.png' },
  { name: 'Coaching',  href: '/coaching', icon: '/icon-coaching.png' },
  { name: 'À Propos',  href: '/about',    icon: '/icon-about.png' },
  { name: 'Contact',   href: '/contact',  icon: '/icon-contact.png' },
];


export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

 useEffect(() => {
  let lastY = window.scrollY;
  const onScroll = () => {
    const currentY = window.scrollY;
    setScrolled(currentY > 20);
    setHidden(currentY > lastY && currentY > 80);
    lastY = currentY;
  };
  window.addEventListener('scroll', onScroll);
  return () => window.removeEventListener('scroll', onScroll);
}, []);

  return (
    <>
      <Disclosure as="div" className={`cb-nav-wrapper${scrolled ? ' scrolled' : ''}${hidden ? ' hidden' : ''}`}>
        {({ open }) => (
          <>
            <div className={`cb-pill${scrolled ? ' scrolled' : ''}`}>
              <Link href="/" className="cb-logo">
               <Image
                alt="Boost Logo"
                src="/logo11.png"
                width={461}
                height={189}
                priority
                style={{ width: '90px', height: 'auto' }}
              />
              </Link>
              <nav className="cb-links" aria-label="Navigation principale">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`cb-item${isActive ? ' active' : ''}`}
                    >
                      <span className="cb-bubble" aria-hidden="true">
                      {item.icon.startsWith('/') 
                       ? <Image src={item.icon} alt="" width={20} height={20} />
                       : item.icon
                        }
                     </span>
                      <span className="cb-label">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <Link href="/login" className="cb-cta">
                Accès Plateforme
              </Link>

              <DisclosureButton className="cb-mobile-toggle" aria-label="Menu">
                {open
                  ? <XMarkIcon className="w-5 h-5" />
                  : <Bars3Icon className="w-5 h-5" />
                }
              </DisclosureButton>
            </div>

            <DisclosurePanel className="cb-mobile-panel">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <DisclosureButton
                    key={item.name}
                    as={Link}
                    href={item.href}
                    className={`cb-mobile-item${isActive ? ' active' : ''}`}
                  >
                    <span className="cb-mobile-icon">
  {item.icon.startsWith('/')
    ? <Image src={item.icon} alt="" width={20} height={20} />
    : item.icon
  }
</span>
                    {item.name}
                  </DisclosureButton>
                );
              })}
              <Link href="/login" className="cb-mobile-cta">
                Accès Plateforme
              </Link>
            </DisclosurePanel>
          </>
        )}
      </Disclosure>
    </>
  );
}
