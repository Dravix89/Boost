import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <section className="mt-10 pt-5 pb-5 bg-[#ffffff3b] rounded-[7.5rem]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#113160d2] mb-4 leading-tight">
            Politique De Confidentialité
          </h1>
          <p className="text-[#091831c4] text-base">
            Dernière mise à jour : Juin 2026
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-gray max-w-none space-y-10">

            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">1. Introduction</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Boost (&laquo;&nbsp;nous&nbsp;&raquo;, &laquo;&nbsp;notre&nbsp;&raquo;) accorde une grande importance à la protection
                de vos données personnelles. La présente politique décrit comment nous collectons,
                utilisons et protégeons les informations que vous nous confiez lorsque vous utilisez
                notre site web et nos services.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">2. Données collectées</h2>
              <p className="text-[#091831c4] leading-relaxed mb-3">
                Nous pouvons collecter les données suivantes :
              </p>
              <ul className="list-none space-y-2 pl-0">
                {[
                  'Nom et prénom',
                  'Adresse e-mail',
                  'Numéro de téléphone (si fourni via le formulaire de contact)',
                  'Données de navigation (cookies, adresse IP, pages visitées)',
                  'Informations relatives aux paiements (traitées par un prestataire sécurisé)',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#091831c4]">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#2669d4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">3. Utilisation des données</h2>
              <p className="text-[#091831c4] leading-relaxed mb-3">
                Vos données sont utilisées pour :
              </p>
              <ul className="list-none space-y-2 pl-0">
                {[
                  'Gérer votre compte et accès à la plateforme',
                  'Traiter vos inscriptions aux cours et sessions de coaching',
                  'Vous envoyer des confirmations, rappels et informations pédagogiques',
                  'Améliorer nos services et personnaliser votre expérience',
                  'Répondre à vos demandes de support ou de contact',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#091831c4]">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#2669d4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">4. Cookies</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Notre site utilise des cookies pour améliorer votre expérience de navigation.
                Les cookies sont de petits fichiers stockés sur votre appareil. Vous pouvez
                configurer votre navigateur pour refuser les cookies, mais certaines
                fonctionnalités du site pourraient être limitées.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">5. Partage des données</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Nous ne vendons ni ne louons vos données personnelles à des tiers.
                Vos données peuvent être partagées uniquement avec des prestataires
                techniques (hébergement, paiement, envoi d&apos;e-mails) dans le strict
                cadre de la fourniture de nos services, et soumis à des obligations
                de confidentialité.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">6. Conservation des données</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Vos données personnelles sont conservées aussi longtemps que nécessaire
                pour vous fournir nos services, ou conformément aux obligations légales
                applicables. Vous pouvez demander la suppression de vos données à tout moment.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">7. Vos droits</h2>
              <p className="text-[#091831c4] leading-relaxed mb-3">
                Conformément au Règlement Général sur la Protection des Données (RGPD),
                vous disposez des droits suivants :
              </p>
              <ul className="list-none space-y-2 pl-0">
                {[
                  'Droit d\'accès à vos données',
                  'Droit de rectification',
                  'Droit à l\'effacement (droit à l\'oubli)',
                  'Droit à la portabilité',
                  'Droit d\'opposition au traitement',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#091831c4]">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#2669d4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-[#091831c4] leading-relaxed mt-4">
                Pour exercer ces droits, contactez-nous via la page{' '}
                <Link href="/contact" className="text-[#2669d4] hover:underline font-medium">
                  Contact
                </Link>
                .
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">8. Sécurité</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées
                pour protéger vos données contre tout accès non autorisé, perte ou divulgation.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">9. Contact</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Pour toute question relative à cette politique de confidentialité,
                vous pouvez nous contacter via notre{' '}
                <Link href="/contact" className="text-[#2669d4] hover:underline font-medium">
                  formulaire de contact
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-[#e6e8ebb6] flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/"
              className="text-[#113160d2] hover:text-[#2669d4] transition-colors text-base"
            >
              ← Retour à l&apos;accueil
            </Link>
            <Link
              href="/terms"
              className="text-[#113160d2] hover:text-[#2669d4] transition-colors text-base font-medium"
            >
              Voir les Conditions d&apos;utilisation →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
