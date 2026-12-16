"use client";

type VideoEmbedProps =
  | { id: string; src?: never; title?: string; type?: "loom" | "youtube" }
  // A video file served by this site, e.g. src="/videos/launchpad/x.mp4".
  // Its poster defaults to the same path with .jpg.
  | {
      src: string;
      poster?: string;
      id?: never;
      title?: string;
      type?: never;
    };

const frameClass =
  "relative my-6 w-full overflow-hidden rounded-xl border border-[hsl(222_14%_18%)] bg-[hsl(222_14%_5%)]";

export function VideoEmbed(props: VideoEmbedProps) {
  if (props.src !== undefined) {
    return (
      // Fits on one screen: at most 55% of the window height (480px), so
      // the page title and the whole video are in view together.
      <div
        className={`${frameClass} mx-auto`}
        style={{ width: "min(100%, calc(min(55vh, 480px) * 16 / 9))" }}
      >
        {/* biome-ignore lint/a11y/useMediaCaption: narrated walkthroughs have no caption track yet */}
        <video
          src={props.src}
          poster={props.poster ?? props.src.replace(/\.mp4$/, ".jpg")}
          aria-label={props.title ?? "Video walkthrough"}
          controls
          playsInline
          preload="metadata"
          className="block aspect-video w-full object-contain"
        />
      </div>
    );
  }

  const { id, title, type } = props;
  const isYouTube =
    type === "youtube" ||
    id.includes("youtube.com") ||
    id.includes("youtu.be") ||
    (type !== "loom" && id.length === 11);

  let embedUrl = `https://www.loom.com/embed/${id}`;

  if (isYouTube) {
    let videoId = id;
    if (id.includes("youtu.be/")) {
      videoId = id.split("youtu.be/")[1]?.split("?")[0] || id;
    } else if (id.includes("watch?v=")) {
      videoId = id.split("watch?v=")[1]?.split("&")[0] || id;
    } else if (id.includes("embed/")) {
      videoId = id.split("embed/")[1]?.split("?")[0] || id;
    }
    embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;
  }

  return (
    <div className={frameClass} style={{ paddingBottom: "56.25%" }}>
      <iframe
        src={embedUrl}
        title={
          title ?? (isYouTube ? "YouTube video player" : "Video walkthrough")
        }
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
        style={{ border: 0 }}
      />
    </div>
  );
}
