import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import { services } from "@/components/sections/services/services-data"

export function generateStaticParams() {
  return services.map((service) => ({ service: service.id }))
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: serviceId } = await params
  const service = services.find((item) => item.id === serviceId)
  if (!service) notFound()
  const Icon = service.icon

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-32">
      <Link href="/#services" className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        <ArrowLeft className="size-4" /> Back to services
      </Link>
      <div className="mt-12 max-w-2xl">
        <Icon className="size-10 text-primary" aria-hidden="true" />
        <p className="mt-8 text-xs font-semibold tracking-[0.24em] text-primary uppercase">Service {service.number}</p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-7xl">{service.title}</h1>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">{service.description}</p>
      </div>
    </main>
  )
}
