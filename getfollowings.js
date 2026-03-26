(async () => {
  const currentUser = window.location.pathname.split("/")[1];
  const collected = new Set();
  let lastCount = 0;
  let stableRounds = 0;

  function collect() {
    const timeline = document.querySelector(
      '[aria-label="Timeline: Following"]',
    );
    if (!timeline) return;
    const cells = timeline.querySelectorAll('[data-testid="UserCell"]');
    cells.forEach((cell) => {
      const links = cell.querySelectorAll('a[role="link"]');
      for (const link of links) {
        const href = link.getAttribute("href");
        if (href && /^\/[^\/]+$/.test(href) && !href.startsWith("/i/")) {
          collected.add(href.substring(1));
          break;
        }
      }
    });
  }

  // Scroll loop
  while (stableRounds < 5) {
    collect();
    window.scrollBy(0, 1500);
    await new Promise((r) => setTimeout(r, 800));

    if (collected.size === lastCount) {
      stableRounds++;
    } else {
      stableRounds = 0;
    }
    lastCount = collected.size;
  }

  // Scroll back up to catch any virtualized items at the top
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 1000));
  collect();

  // Format output
  const output = Array.from(collected)
    .map((u) => `@${u},@${currentUser}`)
    .join("\n");

  console.log(`\n✅ Found ${collected.size} accounts:\n\n${output}`);

  // Also copy to clipboard
  try {
    await navigator.clipboard.writeText(output);
    console.log("\n📋 Copied to clipboard!");
  } catch (e) {
    console.log(
      "\n⚠️ Could not copy to clipboard. Select the output above manually.",
    );
  }
})();
