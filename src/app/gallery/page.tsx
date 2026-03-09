
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function GalleryPage() {
  const galleryImages = [
    ...PlaceHolderImages,
    { id: "g1", description: "Large cypress beams", imageUrl: "https://picsum.photos/seed/g1/600/400", imageHint: "cypress beams" },
    { id: "g2", description: "Mahogany planks collection", imageUrl: "https://picsum.photos/seed/g2/600/400", imageHint: "mahogany wood" },
    { id: "g3", description: "Treated fence posts", imageUrl: "https://picsum.photos/seed/g3/600/400", imageHint: "fence posts" },
    { id: "g4", description: "Construction frame timber", imageUrl: "https://picsum.photos/seed/g4/600/400", imageHint: "wood framing" },
    { id: "g5", description: "Eucalyptus logs", imageUrl: "https://picsum.photos/seed/g5/600/400", imageHint: "eucalyptus" },
    { id: "g6", description: "Finished floor planks", imageUrl: "https://picsum.photos/seed/g6/600/400", imageHint: "floor planks" },
  ]

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4">Product Gallery</h1>
          <p className="text-xl text-muted-foreground">Browse our selection of premium timber products and recent construction supply projects in Mombasa.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="group relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-sm hover:shadow-xl transition-all duration-300">
              <Image
                src={img.imageUrl}
                alt={img.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={img.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white font-medium text-lg">{img.description}</p>
                <p className="text-white/60 text-sm">Coastal Timber Supply Quality</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-accent/20 py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-primary font-semibold mb-2">Visit Our Yard</p>
          <h2 className="font-headline text-3xl font-bold mb-8">See Our Full Inventory in Person</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Our digital gallery only shows a fraction of our stock. We have hundreds of logs and planks available at our main yard in Mikindani, Mombasa.
          </p>
        </div>
      </section>
    </div>
  )
}
