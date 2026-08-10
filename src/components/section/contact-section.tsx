import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Let&apos;s connect
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Interested in discussing cloud infrastructure, DevOps, cloud support, or entry-level engineering opportunities?
        </p>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Connect with me through LinkedIn, GitHub, or email.
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
          {Object.entries(DATA.contact.social).map(([key, social]) => (
            <a
              key={key}
              href={social.url}
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

