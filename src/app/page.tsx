
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Truck, Ruler, Hammer, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-timber")
  const productImages = PlaceHolderImages.filter(img => ["timber-planks", "construction-timber", "wood-texture"].includes(img.id))

  const fallbackImage = "https://picsum.photos/seed/timber/800/600"

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage?.imageUrl || "https://picsum.photos/seed/timber/1200/800"}
            alt={heroImage?.description || "Quality Timber Yard"}
            fill
            className="object-cover brightness-[0.4]"
            priority
            data-ai-hint="timber yard"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl text-white space-y-6">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Quality Timber Supply in Mombasa
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium">
              Your trusted partner for premium construction timber, wood planks, and custom cutting services across the coastal region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-semibold">
                <Link href="/services">View Our Products</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                <Link href="/location">Find Our Store</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold text-primary">Coastal Timber Supply</h2>
            <p className="text-muted-foreground leading-relaxed">
              For over a decade, Coastal Timber Supply has been at the forefront of the timber industry in Mombasa. We specialize in sourcing and processing the finest local and imported timber, ensuring that our clients receive durable and sustainable wood for every project.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you are building a modern coastal villa, a commercial warehouse, or a custom furniture piece, we have the right materials and expertise to support your vision.
            </p>
            <Button asChild variant="link" className="p-0 text-secondary h-auto font-semibold">
              <Link href="/about">Learn more about our history →</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
              <Image 
                src={productImages[0]?.imageUrl || fallbackImage} 
                alt={productImages[0]?.description || "Timber product"} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg mt-8">
              <Image 
                src={productImages[1]?.imageUrl || fallbackImage} 
                alt={productImages[1]?.description || "Timber construction"} 
                fill 
                className="object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="bg-accent/50 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold text-primary mb-4">Why Choose Our Timber?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We don't just sell wood; we provide the backbone for your dreams with quality and integrity.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: CheckCircle2, title: "Premium Grade", desc: "Rigorous quality checks for strength and durability." },
              { icon: Truck, title: "Fast Delivery", desc: "Efficient logistics across Mombasa and beyond." },
              { icon: Ruler, title: "Custom Sizing", desc: "Precise cutting to meet your project specifications." },
              { icon: Hammer, title: "Bulk Orders", desc: "Competitive pricing for large-scale construction." },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <item.icon className="h-10 w-10 text-secondary mb-4" />
                <h3 className="font-bold text-lg mb-2 text-primary">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Trust Indicators */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold mb-6">Trusted by Developers</h2>
              <p className="text-primary-foreground/80 mb-8">
                Join hundreds of satisfied contractors and homeowners in Mombasa who trust Coastal Timber for their most critical structural needs.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">500+</div>
                  <div className="text-sm text-primary-foreground/60 uppercase tracking-wider">Projects Completed</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">10+</div>
                  <div className="text-sm text-primary-foreground/60 uppercase tracking-wider">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10">
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-secondary text-secondary" />)}
                  </div>
                  <p className="italic text-sm text-primary-foreground/90 mb-4">
                    "The quality of the timber was exceptional, and the delivery was right on time. Highly recommended for construction!"
                  </p>
                  <div className="font-semibold text-secondary">— Client {i}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto py-16 border-y border-border">
          <h2 className="font-headline text-4xl font-bold text-primary mb-6">Ready to Start Your Build?</h2>
          <p className="text-lg text-muted-foreground mb-10">
            Get an instant quote or visit our yard today. We are ready to supply the best timber for your construction project in Mombasa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-secondary text-white px-8">
              <Link href="https://wa.me/254700000000?text=Hello%20I%20would%20like%20to%20inquire%20about%20your%20timber%20products" target="_blank">
                WhatsApp Inquiry
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary text-primary px-8">
              <Link href="/services">Explore Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
