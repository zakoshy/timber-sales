
import Image from "next/image"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const services = [
  {
    title: "Timber Sales",
    description: "Wide variety of timber types suitable for furniture, flooring, and decorative purposes.",
    features: ["Hardwood & Softwood", "Dried & Treated", "Competitive Rates"],
    image: "timber-planks"
  },
  {
    title: "Construction Timber Supply",
    description: "Heavy-duty timber beams and supports engineered for structural integrity in building projects.",
    features: ["Roofing Beams", "Structural Joists", "Purlins & Rafters"],
    image: "construction-timber"
  },
  {
    title: "Custom Timber Cutting",
    description: "Precise millwork to your exact dimensions. We use modern equipment for clean, accurate cuts.",
    features: ["Custom Dimensions", "Sanding & Finishing", "Prototype Cutting"],
    image: "wood-texture"
  },
  {
    title: "Bulk Orders & Delivery",
    description: "Efficient supply chain management for large developers and construction firms in Mombasa.",
    features: ["Reliable Logistics", "Site-to-Site Delivery", "Wholesale Pricing"],
    image: "timber-delivery"
  }
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground">Comprehensive timber solutions for every construction and design need.</p>
        </div>

        <div className="grid gap-12">
          {services.map((service, index) => {
            const serviceImg = PlaceHolderImages.find(img => img.id === service.image)
            return (
              <div key={index} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={serviceImg?.imageUrl || "https://picsum.photos/seed/service/800/600"}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-3xl font-bold text-primary">{service.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-sm font-medium">
                        <Check className="h-5 w-5 text-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Button asChild className="group">
                      <Link href="https://wa.me/254700000000?text=Hello%20I%20would%20like%20to%20inquire%20about%20your%20services" target="_blank">
                        Request Quote <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-headline text-3xl font-bold mb-6">Need a Custom Timber Solution?</h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-10 text-lg">
            Our experts are available for site visits and consultations to help you choose the right materials for your specific project environment.
          </p>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold">
            <Link href="/location">Contact Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
