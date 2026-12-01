import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] bg-cream px-4 py-20 text-center">
      <h1 className="font-display text-4xl font-extrabold text-forest">Page introuvable</h1>
      <p className="mt-3 text-ink/75">La page demandée n’existe pas.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 font-extrabold text-cream">Retour à l’accueil</Link>
    </section>
  );
}
