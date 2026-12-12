// The link preview image for Launchpad pages. Chat apps such as WhatsApp crop
// the 1200 × 630 image to a square from its middle, so everything that matters
// sits in the centre 600 px.

const GREEN = "#83d63a";

// Lucide's rocket, the same icon Launchpad shows in its own UI.
function Rocket() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 24 24"
      fill="none"
      stroke={GREEN}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

export function LaunchpadImage({
  title,
  line,
  iconSrc,
}: {
  title: string;
  line: string;
  iconSrc: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a0c09",
        backgroundImage:
          "radial-gradient(circle at 50% 115%, rgba(131,214,58,0.32), rgba(10,12,9,0) 60%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 34,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            backgroundImage: `url(${iconSrc})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            color: GREEN,
            textTransform: "uppercase",
          }}
        >
          Launchpad
        </div>
      </div>
      <Rocket />
      <div
        style={{
          marginTop: 28,
          maxWidth: 600,
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.08,
          textAlign: "center",
          letterSpacing: -1.5,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 22,
          maxWidth: 560,
          fontSize: 26,
          lineHeight: 1.35,
          textAlign: "center",
          color: "rgba(255,255,255,0.68)",
        }}
      >
        {line}
      </div>
    </div>
  );
}
