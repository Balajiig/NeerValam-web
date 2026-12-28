# Neer Valam Foundation website

## Run it
1. Install Node.js (version 20.9 or newer) from nodejs.org.
2. Open this folder in Antigravity and open a terminal.
3. Run `npm install`, then `npm run dev`.
4. Open http://localhost:3000

## Change the text
Edit `lib/content.ts`. Goals, plan, questions and contact details are all there.

## Connect the forms
Follow the steps at the top of `docs/google-sheet.gs`. Copy `.env.example` to `.env.local` and fill in both values.
Until then the forms say they are not connected, and nothing is saved.

## Use a real hero photo
Put a wide photo in `public/hero.jpg`, then replace the drawing in `components/HeroScene.tsx` with:

    import Image from "next/image";
    export default function HeroScene() {
      return <Image src="/hero.jpg" alt="Describe the photo here" fill sizes="100vw" style={{ objectFit: "cover", zIndex: -1 }} preload />;
    }

Use a photo you have permission for, with clear space on the left for the headline.

## Put it online
Any host that runs Next.js works. Add `GOOGLE_SCRIPT_URL` and `GOOGLE_SCRIPT_SECRET` in the host's environment settings.
Before launch, fill in the contact details in `lib/content.ts` and add a privacy page.
# NeerValam-web
