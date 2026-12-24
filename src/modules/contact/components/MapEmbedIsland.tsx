import { useState } from "react";
import { MapPinIcon } from "@phosphor-icons/react";
import { getSafeHref } from "@/shared/utils/formatters";

interface MapEmbedIslandProps {
  embedUrl: string | null;
  mapsUrl: string;
}

export function MapEmbedIsland({ embedUrl, mapsUrl }: MapEmbedIslandProps) {
  const [loaded, setLoaded] = useState(false);
  const safeEmbed = embedUrl ? getSafeHref(embedUrl) : null;
  const safeMaps = getSafeHref(mapsUrl);

  if (!safeEmbed) {
    return (
      <div className="mt-5 rounded-[14px] border border-[#E1C68D]/25 bg-[#290910]/55 p-4 text-[13px] leading-[1.55] text-[#F3E8D4]/90">
        <p className="font-medium text-[#E1C68D]">Interactive Map Pending Verification</p>
        <p className="mt-1">
          To avoid displaying an unverified pin, the embedded map remains inactive until the shop owner confirms the exact Google Maps coordinates. Use{" "}
          {safeMaps ? (
            <a
              href={safeMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#E1C68D]/65 underline-offset-4 text-[#FBF5E9] hover:text-[#E1C68D]"
            >
              Get Directions
            </a>
          ) : (
            "Get Directions"
          )}{" "}
          to inspect the supplied starting link.
        </p>
      </div>
    );
  }

  if (loaded) {
    return (
      <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#E1C68D]/35 bg-[#290910]">
        <iframe
          src={safeEmbed}
          title="Map showing Mahalakshmi Sweets location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="press-tactile mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E1C68D]/40 bg-[#FFFFFF]/5 px-5 text-[13px] font-medium text-[#FBF5E9] hover:border-[#E1C68D] hover:bg-[#FFFFFF]/10 cursor-pointer"
    >
      <MapPinIcon size={16} weight="light" aria-hidden="true" />
      <span>Load Interactive Map</span>
    </button>
  );
}
