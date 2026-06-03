import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="text-[#091831c4] relative overflow-hidden" style={{background: 'transparent',  boxShadow: "rgba(0, 0, 0, 0.087) 0px 2px 4px 0px inset"}} role="contentinfo">

<div style={{position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden'}}>
  <div style={{position:'absolute', width:'350px', height:'350px', borderRadius:'50%', bottom:'-100px', right:'5%', boxShadow:'#f8f7f2 0px -2px 6px 0px inset'}}/>
   <div style={{position:'absolute', width:'40px', height:'40px', borderRadius:'50%', bottom:'190px', left:'45%', boxShadow:'#d1bf65 0px -2px 6px 0px inset'}}/>
   <div style={{position:'absolute', width:'80px', height:'80px', borderRadius:'50%', bottom:'150px', left:'20%', boxShadow:'#fffefd 0px -2px 6px 0px inset'}}/>
  <div style={{position:'absolute', width:'170px', height:'170px', borderRadius:'50%', bottom:'20px', left:'45%', boxShadow:'#d1bf65 0px -2px 6px 0px inset'}}/>
  <div style={{position:'absolute', width:'130px', height:'130px', borderRadius:'70%', bottom:'-20px', left:'11%', boxShadow:'#d1bf65 0px -2px 6px 0px inset'}}/>
  <div style={{position:'absolute', width:'100px', height:'100px', borderRadius:'70%', bottom:'30px', left:'30%', boxShadow:'#d1bf65 0px -2px 6px 0px inset'}}/>
</div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
          <Link href="/" className="inline-block mb-2">
          <Image
          alt="Boost Logo"
          src="/logo22.png"
          className="rounded-lg"
          width={460}
          height={191}
          priority
          style={{ width: '80px', height: 'auto' }}
           />
           </Link>
            <p className="text-[#091831c4] text-base leading-relaxed">
              Votre réussite commence ici avec un accompagnement personnalisé.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-[#113160d2]">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/cours" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Nos cours
                </Link>
              </li>
              <li>
                <Link href="/coaching" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Coaching
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-[#113160d2]">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/cours" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Formation académique
                </Link>
              </li>
              <li>
                <Link href="/coaching" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Coaching personnalisé
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Conseils d'orientation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                  Support technique
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-[#113160d2]">Contact</h3>
            <div className="space-y-3">
             <p className="text-[#091831c4] text-base break-all">
              contact@boost.com
             </p>
              <p className="text-[#091831c4] text-base">
                +33 X XX XX XX XX
              </p>
              <p className="text-[#091831c4] text-base">
                XX Rue Bertin Poirée, 75001, Paris.
              </p>
              <div className="flex space-x-3 pt-2">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#091831c4] hover:text-[#2669d4] transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#091831c4] hover:text-[#2669d4] transition-colors"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#091831c4] hover:text-[#2669d4] transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-[#091831c4] text-base">
              © {new Date().getFullYear()} - Boost. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                Politique de confidentialité
              </Link>
              <Link href="/terms" className="text-[#091831c4] hover:text-[#2669d4] transition-colors text-base">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
    
  );
};

export default Footer;
