
import Image from "next/image"
import { ShieldCheck, Target, Heart, History } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "timber-planks")

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4">About Us</h1>
          <p className="text-xl text-muted-foreground">Building Mombasa's future with quality timber since 2012.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={aboutImage?.imageUrl || "https://picsum.photos/seed/about/800/600"}
              alt="Timber processing"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-secondary">
              <History className="h-6 w-6" />
              <h2 className="font-headline text-2xl font-bold">Our History</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Coastal Timber Supply started as a small local sawmill in Mombasa. Over the years, we've expanded our operations to become one of the most reliable timber suppliers in the coast region. Our journey has been defined by a commitment to quality and a deep understanding of the unique construction needs in the coastal climate.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We've played a crucial role in supplying materials for major residential and commercial developments, helping to shape the skyline of Mombasa.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-accent/30 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm space-y-4">
              <div className="h-12 w-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-4">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-primary">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide high-quality, sustainable timber solutions that exceed customer expectations while promoting environmental responsibility in the timber industry.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm space-y-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-primary">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading timber supplier in East Africa, recognized for excellence, innovation, and our contribution to sustainable development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-primary">Why Choose Coastal Timber?</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="text-center space-y-3">
            <div className="mx-auto h-16 w-16 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-4">
              <Heart className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-lg">Customer Focused</h4>
            <p className="text-sm text-muted-foreground">We prioritize your project's unique needs, offering personalized advice and tailored solutions.</p>
          </div>
          <div className="text-center space-y-3">
            <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-lg">Guaranteed Quality</h4>
            <p className="text-sm text-muted-foreground">Every piece of timber is inspected to ensure it meets our high standards for strength and finish.</p>
          </div>
          <div className="text-center space-y-3">
            <div className="mx-auto h-16 w-16 bg-accent rounded-full flex items-center justify-center text-secondary mb-4">
              <History className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-lg">Expert Knowledge</h4>
            <p className="text-sm text-muted-foreground">With a decade of experience in Mombasa, we know exactly what wood works best for the local environment.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
