import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
import { T, useGT } from "gt-react";
import { useState } from "react";

import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

// The newer97/t3code RTL fork is retired: upstream now ships the RTL work. This
// final release only tells people how to get back to upstream T3 Code Nightly.
const UPSTREAM_RELEASES_URL = "https://github.com/pingdotgg/t3code/releases";

const AGENT_INSTRUCTIONS = `The newer97/t3code "T3 Code (Nightly) RTL" fork is discontinued. Upstream T3 Code (pingdotgg/t3code) now includes the RTL fixes, and the fork will get no more releases. Move everything on this machine back to upstream T3 Code Nightly. Threads, projects and settings live in ~/.t3 and are kept; do not delete or modify ~/.t3.

1. Find the newest upstream nightly version (a pre-release tagged v<version>-nightly.<date>.<run>):
   gh release list -R pingdotgg/t3code -L 30 --json tagName -q '[.[] | select(.tagName | contains("-nightly."))][0].tagName'
   (without gh: curl -s "https://api.github.com/repos/pingdotgg/t3code/releases?per_page=30" and take the first tag_name containing "-nightly.")
   Call the version without the leading "v" NIGHTLY.

2. Every machine that runs the t3 CLI or its background service (Linux servers, remote hosts, this Mac if it has a t3 CLI) currently updates from the fork. Point it back at upstream once; after that, its updates come from upstream automatically:
   T3CODE_RELEASE_BASE_URL=https://github.com/pingdotgg/t3code/releases/download t3 update "$NIGHTLY" --channel nightly --yes
   Verify with: t3 --version   (it must print NIGHTLY, not a 0.1.13 fork build)
   If T3CODE_RELEASE_BASE_URL is set to the newer97 fork in a shell profile, systemd unit, launchd plist or .env, remove that line.

3. macOS desktop app: quit "T3 Code (Nightly) RTL", move "/Applications/T3 Code (Nightly) RTL.app" to the Trash, then download the arm64 .dmg from the upstream nightly release (https://github.com/pingdotgg/t3code/releases/tag/v$NIGHTLY) and install "T3 Code (Nightly)". It reads the same ~/.t3 data.

4. Remove the fork's automation: delete any T3 Code scheduled tasks, cron jobs or CI jobs that merge upstream into newer97/t3code or build fork releases. Stop following newer97/t3code.

5. Report each machine's old and new t3 version and whether the desktop app was replaced.`;

export function ForkSunsetBanner() {
  const gt = useGT();
  const [dismissed, setDismissed] = useState(false);
  const { copyToClipboard, isCopied } = useCopyToClipboard();
  if (dismissed) return null;

  return (
    <div
      role="alert"
      className="fixed top-2 left-1/2 z-[60] flex w-[min(760px,calc(100vw-32px))] -translate-x-1/2 items-start gap-3 rounded-lg border border-destructive bg-destructive px-4 py-3 text-sm text-white shadow-lg [-webkit-app-region:no-drag]"
    >
      <div className="min-w-0 flex-1">
        <p className="font-semibold">
          <T>This RTL fork is discontinued.</T>
        </p>
        <p className="mt-0.5 text-white/90">
          <T>
            Upstream T3 Code now includes the RTL fixes, and this build will get no more updates.
            Switch this app and your servers back to the official T3 Code Nightly. Copy the
            instructions below and give them to an agent.
          </T>
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 font-medium text-destructive hover:bg-white/90"
            onClick={() => copyToClipboard(AGENT_INSTRUCTIONS, undefined)}
          >
            {isCopied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
            {isCopied ? <T>Copied</T> : <T>Copy agent instructions</T>}
          </button>
          <a
            href={UPSTREAM_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md border border-white/60 px-2.5 py-1 font-medium hover:bg-white/10"
          >
            <T>Upstream releases</T>
          </a>
        </div>
      </div>
      <button
        type="button"
        aria-label={gt`Dismiss until restart`}
        className="rounded-md p-1 text-white/80 hover:bg-white/10 hover:text-white"
        onClick={() => setDismissed(true)}
      >
        <XIcon className="size-4" />
      </button>
    </div>
  );
}
