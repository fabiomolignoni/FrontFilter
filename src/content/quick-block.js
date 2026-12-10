/**
 * Optional "Block" buttons next to the subreddit of each feed post, of the
 * post a post's page shows, and in a subreddit's own header, beside Create
 * Post. They add an ALL rule, which
 * hides the subreddit's posts everywhere, and offer an undo. Settings are
 * written to storage; the usual listeners apply them.
 */
FrontFilter.createQuickBlock = function ({ getSettings, isAllowed }) {
  const { feed: FEED } = FrontFilter.SELECTORS;
  const { t } = FrontFilter.i18n;
  const BUTTON_CLASS = "frontfilter-block-subreddit";
  const HEADER_BUTTON_CLASS = "frontfilter-block-subreddit--header";
  const TOAST_CLASS = "frontfilter-block-toast";
  const TOAST_DURATION = 6000;
  // Blocking the subreddit on screen sends the page straight to the block
  // page, which offers the undo instead of the toast. A one-time token,
  // stored with the rule, limits that offer to this redirect.
  const UNDO_WINDOW = 10000;
  let buttonsShown = false;
  let pendingUndo = null;
  let toast = null;
  let toastTimer = null;

  function getPostSubreddit(post) {
    const [name = ""] = FrontFilter.posts.subreddits(post);
    return name;
  }

  // A subreddit's own feed only holds its posts, profile posts have no
  // subreddit to block, and allowed subreddits override block rules.
  function isBlockable(name, pageSubreddit) {
    return Boolean(name) && !name.startsWith("u_") && name !== pageSubreddit && !isAllowed(name);
  }

  // A button's text, in the interface's language.
  function label(button) {
    const name = button.dataset.subreddit;
    button.textContent = t("quickBlockButton");
    button.title = t("quickBlockTitle", name);
    button.setAttribute("aria-label", t("quickBlockLabel", name));
  }

  function createButton(name, className = BUTTON_CLASS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.subreddit = name;
    label(button);
    button.addEventListener("click", (event) => {
      // The whole card is a link to the post.
      event.preventDefault();
      event.stopPropagation();
      void block(name);
    });
    return button;
  }

  // A card's own credit bars, wherever its layout holds them: a bar in a
  // card nested in this one is that card's. A recommended post has a
  // second one, for the reason it is shown.
  function findCreditBars(post) {
    return Array.from(post.querySelectorAll(FEED.creditBar))
      .filter((bar) => bar.closest(post.localName) === post);
  }

  // A card's own Join, in its credit bars: not the one in the subreddit's
  // hover card, which shows only while the pointer is on the name.
  function findJoin(creditBars) {
    return creditBars
      .flatMap((bar) => Array.from(bar.querySelectorAll(FEED.joinButton)))
      .find((join) => !join.closest(FEED.hovercard));
  }

  // Puts a card's button next to Join and the overflow menu, which Reddit
  // keeps above the card's full-size post link: before Join, wherever the
  // bar's layout holds it. Without Join, as for a joined subreddit or on a
  // post's page, the button leads the bar's last group, or comes before the
  // overflow menu. A button put elsewhere moves there, as when the bar was
  // still arriving: a post's page has it in the HTML Reddit streams in.
  function place(button, creditBars) {
    const join = findJoin(creditBars);
    if (join) {
      if (button.nextElementSibling !== join) join.before(button);
      return;
    }
    const [creditBar] = creditBars;
    const groups = Array.from(creditBar.children).filter((child) => child !== button);
    const menu = creditBar.querySelector(FEED.overflowMenu);
    if (groups.length > 1) {
      const group = groups.at(-1);
      if (group.firstElementChild !== button) group.prepend(button);
    } else if (menu) {
      if (button.nextElementSibling !== menu) menu.before(button);
    } else if (!button.parentElement) {
      creditBar.prepend(button);
    }
  }

  function updatePost(post, enabled, pageSubreddit) {
    const creditBars = findCreditBars(post);
    const existing = creditBars.map((bar) => bar.querySelector(`.${BUTTON_CLASS}`)).find(Boolean);
    const name = getPostSubreddit(post);
    if (!enabled || creditBars.length === 0 || !isBlockable(name, pageSubreddit)) {
      existing?.remove();
      return;
    }
    const current = existing?.dataset.subreddit === name;
    if (!current) existing?.remove();
    place(current ? existing : createButton(name), creditBars);
  }

  function update() {
    const enabled = getSettings().showBlockSubredditButton;
    if (!enabled && !buttonsShown) return;
    const pageSubreddit = FrontFilter.getSubredditPath(window.location.pathname)?.name || "";
    for (const post of document.querySelectorAll(FEED.posts)) updatePost(post, enabled, pageSubreddit);
    // A post's own page is one of its subreddit's pages, yet shows that
    // post alone: its button blocks the subreddit, as the header's does,
    // and so the page too.
    for (const post of document.querySelectorAll(FEED.pagePost)) updatePost(post, enabled, "");
    updateHeaders(enabled);
    buttonsShown = enabled;
  }

  function updateHeaders(enabled) {
    for (const headerButtons of document.querySelectorAll(FEED.subredditHeaderButtons)) {
      const name = FrontFilter.normalizeSubredditName(headerButtons.getAttribute("name"));
      const previous = headerButtons.previousElementSibling;
      const existing = previous?.classList.contains(BUTTON_CLASS) ? previous : null;
      if (!enabled || !isBlockable(name, "")) {
        existing?.remove();
        continue;
      }
      if (existing?.dataset.subreddit === name) continue;
      existing?.remove();
      headerButtons.before(createButton(name, `${BUTTON_CLASS} ${HEADER_BUTTON_CLASS}`));
    }
  }

  // Returns the undo token for the redirect a block made on this very page
  // causes, and nothing for any later redirect or navigation.
  function takeUndo(name) {
    const pending = pendingUndo;
    pendingUndo = null;
    return pending && pending.name === name && pending.url === window.location.href
      ? pending.token
      : "";
  }

  function createToken() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
      byte.toString(16).padStart(2, "0")
    ).join("");
  }

  async function readBlockedSubreddits() {
    const { blockedSubreddits } = await chrome.storage.local.get("blockedSubreddits");
    return blockedSubreddits;
  }

  async function block(name) {
    try {
      const { entries, added, previousMode } =
        FrontFilter.addBlockedSubreddit(await readBlockedSubreddits(), name);
      const pageSubreddit = FrontFilter.getSubredditPath(window.location.pathname)?.name;
      const redirects = added && pageSubreddit === name;
      const token = redirects ? createToken() : "";
      // Set before writing: the storage listener redirects right away.
      pendingUndo = redirects ? { name, token, url: window.location.href } : null;
      if (added) {
        await chrome.storage.local.set({
          blockedSubreddits: entries,
          ...(redirects && {
            [FrontFilter.QUICK_BLOCK_UNDO_KEY]: {
              subreddit: name, previousMode, token, expires: Date.now() + UNDO_WINDOW,
            },
          }),
        });
      }
      showToast(
        added ? t("quickBlockDone", name) : t("quickBlockAlready", name),
        added ? () => void undo(name, previousMode) : null,
      );
    } catch (error) {
      pendingUndo = null;
      showToast(t("quickBlockFailed", name, error.message));
    }
  }

  async function undo(name, previousMode) {
    try {
      const entries = FrontFilter.undoBlockedSubreddit(
        await readBlockedSubreddits(), name, previousMode,
      );
      await chrome.storage.local.set({ blockedSubreddits: entries });
      showToast(previousMode === "home"
        ? t("quickBlockUndoneToFront", name)
        : t("quickBlockUndone", name));
    } catch (error) {
      showToast(t("quickBlockUndoFailed", name, error.message));
    }
  }

  function showToast(message, onUndo = null) {
    clearTimeout(toastTimer);
    toast?.remove();
    toast = document.createElement("div");
    toast.className = TOAST_CLASS;
    toast.setAttribute("role", "status");
    const text = document.createElement("span");
    text.textContent = message;
    toast.append(text);
    if (onUndo) {
      const undoButton = document.createElement("button");
      undoButton.type = "button";
      undoButton.textContent = t("commonUndo");
      undoButton.addEventListener("click", onUndo);
      toast.append(undoButton);
    }
    (document.body || document.documentElement).append(toast);
    const current = toast;
    toastTimer = setTimeout(() => {
      current.remove();
      if (toast === current) toast = null;
    }, TOAST_DURATION);
  }

  // Buttons already on the page take the language's text when it changes.
  function relabel() {
    for (const button of document.querySelectorAll(`.${BUTTON_CLASS}`)) label(button);
  }

  return { update, takeUndo, relabel };
};
