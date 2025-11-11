import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, BookOpen, Heart, Sparkles } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-background to-emerald-50 px-4 py-20 lg:py-32">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm text-rose-800">
                <Sparkles className="h-4 w-4" />
                <span className="font-serif">Guide numérique complet</span>
              </div>
              <h1 className="font-serif text-5xl leading-tight tracking-tight text-foreground lg:text-6xl text-balance">
                La ménopause n'est pas une fin, c'est une transition
              </h1>
              <p className="text-xl leading-relaxed text-muted-foreground text-pretty">
                Un guide bienveillant pour comprendre, apaiser et se réinventer durant cette période unique de votre
                vie.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="text-lg" asChild>
                  <a href="#acheter">Télécharger l'eBook maintenant</a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg bg-transparent" asChild>
                  <a href="#auteur">En savoir plus</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-gradient-to-br from-rose-200 to-emerald-200 shadow-2xl">
                <img
                  src="/serene-woman-in-nature--soft-light--peaceful--femi.jpg"
                  alt="Femme confiante et sereine"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-background p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <Heart className="h-8 w-8 text-rose-500" fill="currentColor" />
                  <div>
                    <p className="font-serif text-2xl font-bold">9,90 €</p>
                    <p className="text-sm text-muted-foreground">Accès instantané</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Presentation Section */}
      <section className="bg-background px-4 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-serif text-4xl tracking-tight text-foreground lg:text-5xl">
              Retrouvez équilibre et sérénité
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Bouffées de chaleur, fatigue, sommeil perturbé, prise de poids... Ce guide vous aide à retrouver équilibre
              et sérénité, naturellement. Découvrez comment traverser cette transition avec confiance et douceur.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Comprendre les changements",
                description:
                  "Découvrez ce qui se passe dans votre corps et pourquoi ces transformations sont naturelles.",
              },
              {
                icon: Heart,
                title: "Réguler naturellement",
                description:
                  "Des solutions douces et naturelles pour harmoniser vos hormones et apaiser les symptômes.",
              },
              {
                icon: Sparkles,
                title: "Adapter votre mode de vie",
                description: "Nutrition, exercice, sommeil : des conseils pratiques pour votre quotidien.",
              },
              {
                icon: Check,
                title: "Retrouver confiance",
                description: "Cultivez votre féminité et redécouvrez votre force intérieure durant cette transition.",
              },
              {
                icon: Heart,
                title: "Témoignages inspirants",
                description: "Des histoires authentiques de femmes qui se sont réinventées avec grâce.",
              },
              {
                icon: Sparkles,
                title: "Approche holistique",
                description: "Une vision complète qui allie corps, esprit et émotions pour un bien-être durable.",
              },
            ].map((benefit, i) => (
              <Card key={i} className="border-2 p-6 transition-all hover:shadow-lg">
                <benefit.icon className="mb-4 h-10 w-10 text-rose-500" />
                <h3 className="mb-2 font-serif text-xl font-semibold">{benefit.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-rose-50 px-4 py-20">
        <div className="container mx-auto max-w-4xl text-center">
          <blockquote className="space-y-6">
            <p className="font-serif text-3xl leading-relaxed text-foreground lg:text-4xl text-balance">
              "La ménopause est une invitation à écouter son corps, pas à le combattre."
            </p>
            <footer className="text-lg text-muted-foreground">— Extrait du guide</footer>
          </blockquote>
          <div className="mt-12">
            <img src="/elegant-ebook-mockup-on-tablet--wellness-book--sof.jpg" alt="Aperçu de l'eBook" className="mx-auto rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section id="auteur" className="bg-background px-4 py-20">
        <div className="container mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <h2 className="mb-6 font-serif text-4xl tracking-tight text-foreground">À propos de l'auteure</h2>
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Écrit par <strong className="text-foreground">Sophie Beaumont</strong>, passionnée de bien-être
                  féminin et de santé naturelle depuis plus de 15 ans.
                </p>
                <p>
                  Son approche holistique mêle science, nutrition, et équilibre émotionnel pour accompagner les femmes
                  dans leur parcours de santé. Formée en naturopathie et coach en développement personnel, Sophie a aidé
                  des centaines de femmes à traverser cette période de transition avec confiance.
                </p>
                <p>
                  À travers ce guide, elle partage son expertise et sa bienveillance pour vous offrir les clés d'une
                  ménopause épanouie.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-rose-200 to-emerald-200 shadow-xl">
                <img
                  src="/professional-woman-portrait--warm-smile--wellness-.jpg"
                  alt="Sophie Beaumont, auteure"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="acheter" className="bg-gradient-to-br from-rose-100 via-background to-emerald-100 px-4 py-20">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-4 border-rose-200 p-8 shadow-2xl lg:p-12">
            <div className="text-center">
              <h2 className="mb-4 font-serif text-4xl tracking-tight text-foreground lg:text-5xl">
                Commencez votre transformation aujourd'hui
              </h2>
              <p className="mb-8 text-xl leading-relaxed text-muted-foreground text-pretty">
                Rejoignez des centaines de femmes qui ont choisi de vivre leur ménopause avec sérénité et confiance.
              </p>
              <div className="mb-8 flex items-center justify-center gap-3">
                <span className="font-serif text-5xl font-bold text-foreground">9,90 €</span>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">Format PDF</p>
                  <p className="text-sm text-muted-foreground">Accès instantané</p>
                </div>
              </div>
              <Button size="lg" className="text-xl px-12 py-6 h-auto" asChild>
                <a href="https://buy.stripe.com/votre-lien">Télécharger maintenant</a>
              </Button>
              <p className="mt-6 text-sm text-muted-foreground">
                🔒 Paiement sécurisé • Accès immédiat après validation
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-background px-4 py-20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-serif text-4xl tracking-tight text-foreground">
            Ce qu'elles en disent
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Marie L.",
                age: "52 ans",
                text: "Un livre libérateur et plein de douceur. J'ai enfin compris que cette période était une opportunité de me redécouvrir.",
              },
              {
                name: "Catherine D.",
                age: "48 ans",
                text: "J'ai enfin compris ce que vivait mon corps. Les conseils sont pratiques et faciles à intégrer au quotidien.",
              },
              {
                name: "Isabelle M.",
                age: "55 ans",
                text: "Ce guide m'a accompagnée avec bienveillance. Je me sens plus en paix avec cette transition naturelle.",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-rose-500">
                      ★
                    </span>
                  ))}
                </div>
                <p className="mb-4 leading-relaxed text-muted-foreground">"{testimonial.text}"</p>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.age}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-gradient-to-br from-emerald-50 to-rose-50 px-4 py-20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-12 text-center font-serif text-4xl tracking-tight text-foreground">Questions fréquentes</h2>
          <div className="space-y-6">
            {[
              {
                q: "Est-ce que ce guide remplace un suivi médical ?",
                r: "Non, ce guide ne remplace pas un accompagnement médical. Il vient en complément d'un suivi professionnel, en vous offrant des conseils bien-être, des techniques naturelles et une meilleure compréhension de cette période.",
              },
              {
                q: "Le livre est-il disponible en format papier ?",
                r: "Pour le moment, le guide est uniquement disponible en version numérique (PDF), ce qui vous permet d'y accéder instantanément sur tous vos appareils.",
              },
              {
                q: "Combien de temps ai-je accès au livre après l'achat ?",
                r: "L'accès est permanent ! Une fois acheté, le PDF est à vous pour toujours. Vous pouvez le télécharger, le sauvegarder et le consulter autant de fois que vous le souhaitez.",
              },
              {
                q: "Le guide convient-il aux femmes en pré-ménopause ?",
                r: "Absolument ! Ce guide accompagne toutes les phases de la transition : pré-ménopause, ménopause et post-ménopause. Les conseils sont adaptés à chaque étape.",
              },
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">{faq.q}</h3>
                <p className="leading-relaxed text-muted-foreground">{faq.r}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground px-4 py-12 text-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-serif text-2xl">Bien vivre sa ménopause</h3>
              <p className="text-sm leading-relaxed opacity-80">
                Votre guide bienveillant pour une transition sereine et épanouie.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Liens utiles</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#acheter" className="opacity-80 hover:opacity-100">
                    Acheter le guide
                  </a>
                </li>
                <li>
                  <a href="#auteur" className="opacity-80 hover:opacity-100">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="#faq" className="opacity-80 hover:opacity-100">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Informations</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="opacity-80 hover:opacity-100">
                    Mentions légales
                  </a>
                </li>
                <li>
                  <a href="#" className="opacity-80 hover:opacity-100">
                    Politique de confidentialité
                  </a>
                </li>
                <li>
                  <a href="#" className="opacity-80 hover:opacity-100">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-background/20 pt-8 text-center text-sm opacity-80">
            <p>© 2025 Bien vivre sa ménopause. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
