import { ExternalLink } from "lucide-react";

const postUrl =
  "https://www.linkedin.com/feed/update/urn:li:activity:7534258389389062144";
const videoPoster =
  "https://media.licdn.com/dms/image/v2/D5605AQHVROSFCtSOfw/videocover-high/B56aI8Pu1AKIBM-/0/1796307111781?e=2147483647&v=beta&t=J4nNDW_T-4Ay-5z2OwAfKtc9zS0mZ_HWlymEreOgFCM";
const captionsUrl =
  "https://dms.licdn.com/playlist/vid/v2/D5605AQHVROSFCtSOfw/video-auto-caption-webvtt-acs-singleton/B56aI8Pu1AKIEA-/0/1796307426432?e=2147483647&v=beta&t=mLzsxwd-EQl1WASADHPdqtcFJVQs6K7kAUpoWZu6qNo";

export function FellowStories() {
  return (
    <section
      id="fellow-stories"
      className="relative border-t border-border px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gradient font-medium">
            / Fellow Stories · 2026
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight leading-[1.05] md:text-6xl">
            In their <span className="text-gradient">own words</span>.
          </h2>
          <p className="mt-6 text-muted-foreground">
            Twelve weeks, twelve countries, and one shared mission. Hear our
            2026 graduates reflect on what they learned and the connections
            they built across the region.
          </p>
          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-white"
          >
            Open the full post on LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <video
          controls
          playsInline
          preload="metadata"
          poster={videoPoster}
          aria-label="AI for Asia Fellowship 2026 graduate stories"
          className="aspect-video w-full rounded-xl border border-white/10 bg-black"
        >
          <source
            src="https://dms.licdn.com/playlist/vid/v2/D5605AQHVROSFCtSOfw/mp4-720p-30fp-crf28/B56aI8Pu1AKIB8-/0/1796307174694?e=2147483647&v=beta&t=mqfUgaCewdiIscpurfZMBnE4NWn6EZO2SGPT29GB3Us"
            type="video/mp4"
          />
          <source
            src="https://dms.licdn.com/playlist/vid/v2/D5605AQHVROSFCtSOfw/mp4-640p-30fp-crf28/B56aI8Pu1AKIB4-/0/1796307155338?e=2147483647&v=beta&t=kU_ohl1joTpDok6tp_m71Lq2HxC81s-lJwO9vxB3vSQ"
            type="video/mp4"
          />
          <track
            kind="captions"
            src={captionsUrl}
            srcLang="en"
            label="English"
            default
          />
          Your browser does not support embedded video.
        </video>
      </div>
    </section>
  );
}
