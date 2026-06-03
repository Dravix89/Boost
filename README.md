# Boost - Plateforme de Soutien Scolaire & Coaching

Plateforme web de soutien personnalisé et de coaching individuel, conçue pour booster les résultats et accompagner les élèves dans l'atteinte de leurs objectifs.

## Stack technique

- **Framework** : Next.js 16 (App Router)
- **Runtime** : React 19
- **Langage** : TypeScript
- **Style** : Tailwind CSS v4
- **UI** : Radix UI, Headless UI, Lucide React, Heroicons
- **Formulaires** : React Hook Form + Zod
- **État global** : Redux Toolkit + Redux Persist
- **Notifications** : React Hot Toast
- **Police** : Geist (Google Fonts)

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## Structure du projet

```
app/
├── about/
│   └── page.tsx
├── coaching/
│   └── page.tsx
├── components/
│   ├── ui/
│   │   └── select.tsx
│   ├── AccessSteps.tsx
│   ├── AvailableGroupsSection.tsx
│   ├── BenefitCard.tsx
│   ├── CoachCard.tsx
│   ├── CoachesSection.tsx
│   ├── CoachingMethodSection.tsx
│   ├── CommitmentCard.tsx
│   ├── CommitmentSection.tsx
│   ├── ContactForm.tsx
│   ├── CourseCard.tsx
│   ├── CourseGrid.tsx
│   ├── CourseHeader.tsx
│   ├── CourseOverview.tsx
│   ├── CourseSection.tsx
│   ├── CTASection.tsx
│   ├── FilterTabs.tsx
│   ├── Footer.tsx
│   ├── GroupCard.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── HowItWorksSection.tsx
│   ├── HowJoinGroup.tsx
│   ├── InfoItem.tsx
│   ├── MethodStep.tsx
│   ├── Pagination.tsx
│   ├── PracticalInfo.tsx
│   ├── Questions.tsx
│   ├── ServiceCard.tsx
│   ├── ServicesSection.tsx
│   ├── SpecialOffer.tsx
│   ├── StatsSection.tsx
│   ├── TestimoialsSection.tsx
│   ├── Testimonials.tsx
│   ├── ValueCard.tsx
│   ├── ValueSection.tsx
│   ├── WhyCoachingSection.tsx
│   └── WhyGroupSection.tsx
├── contact/
│   └── page.tsx
├── cours/
│   ├── [id]/
│   │   └── page.tsx
│   └── page.tsx
├── groupes/
│   └── page.tsx
├── lib/
│   └── utils.ts
├── privacy/
│   └── page.tsx
├── terms/
│   └── page.tsx
├── globals.css
├── layout.tsx
└── page.tsx
```

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement (Turbopack) |
| `npm run build` | Build de production |
| `npm run start` | Lance le serveur de production |
| `npm run lint` | Analyse du code |
