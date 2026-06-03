import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <section className="mt-10 pt-5 pb-5 bg-[#ffffff3b] rounded-[7.5rem]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#113160d2] mb-4 leading-tight">
            Conditions D&apos;utilisation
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
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">1. Acceptation des conditions</h2>
              <p className="text-[#091831c4] leading-relaxed">
                En accédant et en utilisant les services de Boost, vous acceptez
                d&apos;être lié par les présentes conditions d&apos;utilisation. Si vous n&apos;acceptez pas
                ces conditions, veuillez ne pas utiliser notre site ou nos services.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">2. Description des services</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Boost propose des cours de soutien scolaire personnalisés et des
                sessions de coaching individuel destinés à aider les élèves et étudiants à
                atteindre leurs objectifs académiques. Nos services sont accessibles en ligne
                via notre plateforme.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">3. Création de compte</h2>
              <p className="text-[#091831c4] leading-relaxed mb-3">
                Pour accéder à certains services, vous devez créer un compte. Vous vous engagez à :
              </p>
              <ul className="list-none space-y-2 pl-0">
                {[
                  'Fournir des informations exactes et complètes lors de l\'inscription',
                  'Maintenir la confidentialité de vos identifiants de connexion',
                  'Notifier immédiatement Boost de tout accès non autorisé à votre compte',
                  'Être responsable de toutes les activités effectuées depuis votre compte',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#091831c4]">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#2669d4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">4. Inscriptions et paiements</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Les inscriptions aux cours et sessions de coaching sont soumises à paiement
                préalable selon les tarifs indiqués sur la plateforme. Les prix sont exprimés
                en euros toutes taxes comprises. Boost se réserve le droit de
                modifier ses tarifs à tout moment, les modifications s&apos;appliquant aux nouvelles
                inscriptions uniquement.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">5. Politique d&apos;annulation</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Toute annulation d&apos;une session de coaching doit être effectuée au minimum
                24 heures avant l&apos;heure prévue. En cas d&apos;annulation tardive ou d&apos;absence
                non justifiée, la session sera considérée comme consommée. Pour les cours
                en groupe, aucun remboursement ne sera effectué après le début de la session.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">6. Propriété intellectuelle</h2>
              <p className="text-[#091831c4] leading-relaxed">
                L&apos;ensemble des contenus présents sur la plateforme Boost
                (textes, images, vidéos, supports pédagogiques, logo) sont la propriété
                exclusive de Boost et sont protégés par les lois relatives
                à la propriété intellectuelle. Toute reproduction, diffusion ou utilisation
                sans autorisation préalable écrite est strictement interdite.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">7. Comportement des utilisateurs</h2>
              <p className="text-[#091831c4] leading-relaxed mb-3">
                En utilisant nos services, vous vous engagez à ne pas :
              </p>
              <ul className="list-none space-y-2 pl-0">
                {[
                  'Utiliser les services à des fins illégales ou non autorisées',
                  'Partager vos accès à la plateforme avec des tiers',
                  'Enregistrer, reproduire ou distribuer les contenus pédagogiques',
                  'Adopter un comportement irrespectueux envers les formateurs ou autres utilisateurs',
                  'Tenter de perturber le fonctionnement de la plateforme',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#091831c4]">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#2669d4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">8. Limitation de responsabilité</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Boost s&apos;engage à fournir des services de qualité mais ne peut
                garantir des résultats scolaires spécifiques. Les performances académiques
                dépendent de nombreux facteurs propres à chaque élève. Notre responsabilité
                se limite à la fourniture des services décrits et ne saurait excéder
                le montant payé pour lesdits services.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">9. Modifications des conditions</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Boost se réserve le droit de modifier les présentes conditions
                à tout moment. Les modifications entrent en vigueur dès leur publication
                sur cette page. Il vous appartient de consulter régulièrement cette page
                pour rester informé des éventuelles mises à jour.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">10. Droit applicable</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Les présentes conditions sont régies par le droit français. En cas de litige,
                les parties s&apos;engagent à rechercher une solution amiable avant tout recours
                judiciaire. À défaut, les tribunaux compétents seront ceux du ressort
                du siège social de Boost.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#113160d2] mb-3">11. Contact</h2>
              <p className="text-[#091831c4] leading-relaxed">
                Pour toute question relative aux présentes conditions, contactez-nous
                via notre{' '}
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
              className="text-[#113160d2] hover:text-[#2669d4]  transition-colors text-base"
            >
              ← Retour à l&apos;accueil
            </Link>
            <Link
              href="/privacy"
              className="text-[#113160d2] hover:text-[#2669d4] transition-colors text-base font-medium"
            >
              Voir la Politique de confidentialité →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
