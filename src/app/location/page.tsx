import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Send, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function LocationPage() {
  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4">Contact & Location</h1>
          <p className="text-xl text-muted-foreground">Visit our timber yard in Mombasa or get in touch for a custom quote.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="grid gap-6">
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Our Address</h3>
                  <p className="text-muted-foreground">Mikindani Road, Industrial Area, Mombasa, Kenya</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Phone Numbers</h3>
                  <p className="text-muted-foreground">+254 700 000 000 / +254 711 222 333</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-accent rounded-xl flex items-center justify-center text-secondary shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Email Support</h3>
                  <p className="text-muted-foreground">sales@coastaltimber.co.ke</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center text-muted-foreground shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Business Hours</h3>
                  <p className="text-muted-foreground">Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground">Sat: 8:00 AM - 1:00 PM</p>
                  <p className="text-muted-foreground">Sun: Closed</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-4">
              <h3 className="font-bold text-xl text-primary">Send a Quick Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input placeholder="john@example.com" type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input placeholder="Inquiry about timber prices" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[120px]" />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          <div className="relative h-full min-h-[500px] w-full rounded-2xl overflow-hidden shadow-lg border group">
            {/* Google Maps Embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.141757827057!2d39.6644026!3d-4.0434771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1840130f6556f8f7%3A0x7d65608b4976766d!2sMombasa!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coastal Timber Supply Location"
              className="grayscale-[0.2] contrast-[1.1]"
            ></iframe>
            
            {/* Get Directions Button Overlay */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-xs transition-transform duration-300 group-hover:scale-105">
              <Button asChild size="lg" className="w-full bg-white text-primary hover:bg-white/90 shadow-2xl border-2 border-primary/10 font-bold group/dir">
                <Link 
                  href="https://www.google.com/maps/dir/?api=1&destination=-4.0434771,39.6644026" 
                  target="_blank"
                  className="flex items-center justify-center gap-2"
                >
                  <Navigation className="h-5 w-5 text-secondary group-hover/dir:animate-pulse" />
                  Get Directions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
