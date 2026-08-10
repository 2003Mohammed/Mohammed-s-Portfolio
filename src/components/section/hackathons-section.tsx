import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";
import { AwardIcon } from "lucide-react";

export default function HackathonsSection() {
  return (
    <section className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Certifications</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Credentials</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              Certifications supporting cloud security and computer science foundations.
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.certifications.map((certification) => (
            <TimelineItem key={certification.title} className="w-full flex items-start justify-between gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-2 border rounded-full shadow ring-2 ring-border flex-none">
                  <AwardIcon className="size-full text-muted-foreground" aria-hidden />
                </div>
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                <h3 className="font-semibold leading-none">{certification.title}</h3>
                {"href" in certification &&
                  "linkLabel" in certification &&
                  certification.href &&
                  certification.linkLabel && (
                  <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                    <Link href={certification.href} target="_blank" rel="noopener noreferrer">
                      <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                        {certification.linkLabel}
                      </Badge>
                    </Link>
                  </div>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
