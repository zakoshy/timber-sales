
import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function GalleryPage() {
  const timberProducts = [
    { id: "cypress-timber", title: "Cypress Beams", category: "Structural" },
    { id: "mahogany-timber", title: "Mahogany Planks", category: "Furniture Grade" },
    { id: "cedar-timber", title: "Cedar Wood", category: "Outdoor/Durable" },
    { id: "pine-timber", title: "Pine Softwood", category: "General Construction" },
    { id: "eucalyptus-poles", title: "Eucalyptus Poles", category: "Fencing/Posts" },
    { id: "teak-timber", title: "Teak Planks", category: "Flooring/Premium" },
    { id: "timber-planks", title: "Mixed Softwood", category: "Construction" },
    { id: "construction-timber", title: "Roofing Joists", category: "Roofing" },
    { id: "wood-texture", title: "Finished Hardwood", category: "Interior" },
  ]

  const galleryItems = timberProducts.map(item => {
    const imgData = PlaceHolderImages.find(img => img.id === item.id)
    return {
      ...item,
      imageUrl: imgData?.imageUrl || `https://picsum.photos/seed/${item.id}/600/400`,
      description: imgData?.description || "High quality timber product available for order.",
      imageHint: imgData?.imageHint || "timber wood"
    }
  })

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4">Product Gallery</h1>
          <p className="text-xl text-muted-foreground">Select a specific timber type to inquire about pricing and availability. We supply high-grade materials across Mombasa.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <div key={idx} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={item.imageHint}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-headline text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">{item.description}</p>
                <Button asChild className="w-full bg-secondary hover:bg-secondary/90 group/btn">
                  <Link 
                    href={`https://wa.me/254741157757?text=Hello%20Coastal%20Timber%2C%20I%20am%20inquiring%20about%20the%20${encodeURIComponent(item.title)}%20shown%20in%20your%20gallery.`}
                    target="_blank"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire via WhatsApp
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-headline text-3xl font-bold mb-6">Custom Cutting Services</h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-10 text-lg">
            Beyond standard sizes, we offer precision cutting for any timber type in our gallery. Visit our yard for a live consultation.
          </p>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
            <Link href="/location">Contact Our Experts</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
