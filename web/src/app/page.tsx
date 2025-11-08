export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Best Wi?Fi routers and mesh systems (2025)
          </h1>
          <p className="mt-3 max-w-3xl text-zinc-600 dark:text-zinc-400">
            Looking beyond ONO? Here are trusted, latest?generation picks that
            prioritize performance, longevity, and safety online.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "ASUS RT?BE88U (Wi?Fi 7)",
              blurb:
                "Flagship single?router speed, 2.5G WAN/LAN, strong long?term support (AiProtection Pro).",
              why: "Top performance + robust firmware updates",
            },
            {
              name: "TP?Link Archer BE800 (Wi?Fi 7)",
              blurb:
                "Excellent value for cutting?edge Wi?Fi 7; multi?gig ports and solid QoS.",
              why: "Best value high?end",
            },
            {
              name: "Netgear Nighthawk RS700S (Wi?Fi 7)",
              blurb:
                "Ultra?fast with great range; optional Netgear Armor security suite.",
              why: "Peak speed and range",
            },
            {
              name: "Eero Max 7 (Wi?Fi 7 mesh)",
              blurb:
                "Simple, reliable whole?home mesh with automatic updates and strong security defaults.",
              why: "Best set?and?forget mesh",
            },
            {
              name: "TP?Link Deco BE85 (Wi?Fi 7 mesh)",
              blurb:
                "Very fast tri?band mesh for large homes; easy app and parental controls.",
              why: "Performance mesh for big homes",
            },
            {
              name: "Google Nest Wifi Pro (Wi?Fi 6E)",
              blurb:
                "Great simplicity and smart?home integration; ideal for apartments and small homes.",
              why: "Easy and dependable",
            },
            {
              name: "Ubiquiti UniFi U7 Pro (Wi?Fi 7 AP)",
              blurb:
                "Prosumer access point with excellent stability; pair with UniFi gateway/switch.",
              why: "Prosumer/expandable",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-black/10 bg-white p-5 shadow-sm transition hover:shadow md:p-6 dark:border-white/15 dark:bg-zinc-900"
            >
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.blurb}
              </p>
              <p className="mt-3 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {item.why}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold">Pick the right one</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>
                <span className="font-medium">Apartment / small home:</span> Google
                Nest Wifi Pro, or a single ASUS RT?BE88U / Archer BE800.
              </li>
              <li>
                <span className="font-medium">Medium home (up to ~250 m?):</span> ASUS
                RT?BE88U or Archer BE800; add one mesh node if needed.
              </li>
              <li>
                <span className="font-medium">Large / multi?story:</span> Eero Max 7 or
                Deco BE85 2?3?pack for consistent whole?home coverage.
              </li>
              <li>
                <span className="font-medium">Prosumer / expand later:</span> UniFi U7 Pro
                access points with a UniFi gateway and PoE switch.
              </li>
            </ul>
            <p className="mt-3 text-xs text-zinc-500">
              Note: Wi?Fi 7 (802.11be) and 6 GHz availability depend on your
              country?s regulations.
            </p>
          </div>

          <div className="rounded-xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold">Security & safety checklist</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              <li>Enable WPA3; use strong, unique admin and Wi?Fi passwords.</li>
              <li>Turn on automatic firmware updates; check quarterly for releases.</li>
              <li>Create a guest network for visitors and smart?home devices.</li>
              <li>Use DNS filtering (e.g., clean browsing) for malware/phishing protection.</li>
              <li>Disable remote admin and UPnP unless you explicitly need them.</li>
              <li>Set parental controls if required; schedule updates overnight.</li>
            </ul>
          </div>
        </section>

        <footer className="mt-12 text-xs text-zinc-500">
          Updated for 2025 models. All brands mentioned are well?known and
          widely supported. Choose based on coverage needs first, then features.
        </footer>
      </div>
    </div>
  );
}
