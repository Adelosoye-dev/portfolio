import { about } from "@/data/about";
import { siteConfig } from "@/config/site";
import { ButtonAnchor } from "@/components/ui/button";

/** Lead and CV on one side, the longer copy beside it once there is room. */
export function About() {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="max-w-2xl text-xl font-medium tracking-tight text-pretty sm:text-2xl lg:text-3xl">
          {about.lead}
        </p>

        <ButtonAnchor
          href={siteConfig.resume}
          variant="ghost"
          className="mt-8 lg:mt-10"
          download
        >
          Download CV
        </ButtonAnchor>
      </div>

      <div className="text-muted max-w-2xl space-y-5 lg:space-y-6 lg:text-lg">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
