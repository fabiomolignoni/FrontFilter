# Changelog

Notable changes to FrontFilter, newest first.

## 3.2.0 - 2026-12-10

### Added

- A post's own page has a **Block** button too, beside the post's menu,
  while the Block buttons are on. It blocks the post's subreddit, and so
  leads to the block page, which offers to undo it.

### Fixed

- A post's **Block** button no longer disappears once the pointer has
  rested on the post's subreddit: it had moved into the subreddit's card
  that Reddit shows then, and hid with it.
- Home's For You feed shows its posts again with the **scroll limit** on.
  Opening reddit.com showed none: Reddit marks the tab selected only after
  the feed has shown, and the limit took the mark for a switch of feed and
  waited for posts that never came.

## 3.1.0 - 2026-11-24

### Added

- **For You**, in **Block pages**, blocks Home's For You feed: Home opens on
  Following, and no longer shows the For You tab or its posts.
- FrontFilter speaks French, German, Italian, Portuguese, in Brazil's words
  and in Portugal's, and Spanish. **Language**, in the **Settings** tab,
  chooses the language of its pages and of what it adds to Reddit's: the
  system's, by default, or one FrontFilter speaks.

### Changed

- With the scroll limit on, Reddit loads a page of posts only once the limit
  asks for it. Reddit had come to load the next page by itself, in the
  background, as soon as the last posts of a page were seen, even past the
  limit.
- The scroll limit keeps working when Reddit changes its pages. Posts that
  Reddit no longer names in a way FrontFilter can read count as the page
  shows them, after a short wait, instead of staying hidden behind a
  message. And when FrontFilter cannot ask Reddit for the next page, Reddit
  loads it by itself, only while the limit wants more posts.
- The scroll limit says at once when Reddit could not load the next posts,
  where it used to wait 10 seconds.
- A change in Reddit's pages that makes one filter fail no longer stops the
  others on that page.
- Messages in the settings page stay longer the longer they are, and those
  that report a problem stay at least 4 seconds.
- **Post flairs**, in the **Filter** tab, says what the list does, as the
  other lists do.
- The settings page drops the line under **Hide suggested posts**, **Hide
  spoilers** and **Pause statistics**: their names say what they do.
- Dates, times and numbers are written as the language of FrontFilter's
  text writes them, in the system's variant of it, such as British English:
  English text no longer holds dates written in another language.
- The settings page's tabs show their names alone when they are too long to
  fit beside their icons.
- FrontFilter no longer converts settings saved by versions before 3.0 when
  it updates: every installation updated to 3.0 has them converted already.
  Files exported by those versions still import with their meaning.
- While settings are locked, **Settings lock** says that ending the lock
  waits as long as the changes that loosen them. For the 10 minutes after
  locking, in which **End lock** still ends the lock at once, it says how
  many are left. And once the lock ends before a change's delay would pass,
  it says that such changes wait until the lock ends.

### Fixed

- The scroll limit says “1 post shown”, no longer “1 posts shown”, when it
  shows one post.
- A `*` subreddit rule no longer redirects `reddit.com/r/`, which names no
  subreddit.
- With the scroll limit on, a Reddit tab could keep in memory the feeds it
  had left.
- The settings page's card for the page in front always gets an answer from
  that page, so its **Block** button cannot wait on one.
- A feed post's **Block** button sits beside **Join** however Reddit lays
  out the line above the post's title. In the layout that part of Reddit's
  visitors get, the button stood on a line of its own; link posts and polls
  got none; and a post whose line was still arriving could get it at the
  wrong end.
- With the scroll limit on, switching Home between For You and Following
  left the new feed's posts hidden: the limit still counted those of the
  feed left.
- With **Hide usernames** and **Hide avatars** on, the line above a post's
  title in a subreddit's feed, and the one above a comment, no longer start
  with a lone “•” before the time.
- The end of a feed the scroll limit holds back shows one line above the
  limit's message, no longer two.
- With **Hide votes** on, a post's other buttons no longer start a little
  to the right of its text.
- **Hide votes** and **Hide comments** reach ads too: an ad's vote buttons
  and comments button no longer show.
- Hiding sections of the left sidebar no longer leaves their dividers
  behind, one under another.
- With **Hide suggested communities** on, the posts around the place where
  a feed suggested communities are parted by one line, no longer two.
- In a window as narrow as a phone's, the message a **Block** button shows
  has room for its **Undo** button, no longer cut short.

## 3.0.1 - 2026-11-12

### Fixed

- **Import**, in the popup, opens the settings in a tab, on their
  **Settings** tab, where **Import** chooses the file. In Firefox, the file
  picker closed the popup, and the import with it, so the file could not be
  imported from there.

## 3.0.0 - 2026-11-12

### Added

- **Settings lock**, in the **Settings** tab: lock your settings until a
  date you choose, after a warning that says what the lock does, with its
  end date, and asks you to confirm it. While it lasts, changes that block or
  hide more apply at once, and changes that loosen your settings, such as
  removing a rule, allowing a subreddit or turning a filter off, wait an
  hour, 6 hours, a day, 3 days or a week, as you choose, or until the lock
  ends. Ending the lock early, or making it shorter or softer, waits too.
  The settings page lists what waits, and when it applies, and cancels it,
  and a bar under its tabs says until when settings are locked. For 10
  minutes, a change made while locked, or a new lock, can be taken back at
  once. What no impulse would loosen stays free to change: ads, avatars,
  awards and usernames, the left sidebar's Resources, the Block buttons, the
  block page's options, the theme and statistics. FrontFilter asks for the
  `alarms` permission, which shows no warning, to apply what waits when it
  is due.

- **Stats**, a new tab of the settings page: how long you spent on Reddit
  today and on each of the last 7 days, in how many visits, with your daily
  average and how it compares with the week before; how many pages
  FrontFilter blocked, and which most; and how many posts and comments its
  filters hid, and why. Statistics stay on your device, keep daily figures
  for 30 days and totals since counting began, and are not exported with
  your settings. **Pause statistics** stops counting, and **Reset** deletes
  them. In Chrome, time also counts on Reddit pages already open when
  FrontFilter is installed or updated, for which it asks for the
  `scripting` permission; it shows no warning.
- **Undo**, in place of a rule removed from one of the settings page's
  lists.
- Importing a configuration first shows what it would change, with
  **Import** and **Cancel**, and keeps the settings it replaces:
  **Restore**, under **Configuration backup**, puts them back, keeping in
  turn the settings it replaces.
- The settings page is FrontFilter's options page in the browser's
  extension settings, and the popup opens it in a tab, for the same
  subreddit, from the button beside the save state.
- The **Block** tab can hide the block page's **Open settings** button,
  so a blocked page offers only **Go back**, and **Undo block** after a
  one-click block.
- Blocked pages can lead to a website of your choice instead of the block
  page, from the **Block** tab. A one-click **Block** on a subreddit's
  own page still shows the block page, which offers **Undo block**, and so
  does any blocked page while the chosen website is a blocked Reddit page
  itself.
- Keywords written between slashes, such as `/colou?r/`, are regular
  expressions, matched ignoring case.
- Keyword exceptions, in the **Filter** tab's **Keywords**: keyword filters
  never hide a post or comment that contains one of them.
- Flair exceptions, in **Post flairs**: flair filters never hide a post
  whose flair one of them matches, so `*` with `+Discussion` hides every
  post with a flair but discussions.
- `*` alone, as a subreddit rule, matches every subreddit: blocked
  **Everywhere**, with a few subreddits allowed, it keeps only those.
- A list of subreddits, users, keywords or flairs pasted into a field of one
  of the settings page's lists, one per line or separated by commas, adds a
  rule for each.
  Commas inside a regular expression, as in `/a{1,3}/`, do not split it.
- **Comment limit**, in the **Simplify** tab: a post's page shows only its
  first comments, each with its replies, and stops there or shows the next
  group on request, as the scroll limit does with posts. Comments hidden by
  filters do not count, and Reddit loads no more comments while the limit
  is reached.
- **Hide NSFW content**, in the **Filter** tab: posts tagged NSFW, and
  posts from communities tagged NSFW, hide from feeds, search results,
  community highlights, the posts suggested beside a post, and Old Reddit.
  On an NSFW post's own page, its comments hide with it. Hidden posts do not
  count toward the scroll limit.
- **Hide spoilers**, in the **Filter** tab: posts tagged as spoilers hide
  from feeds, search results, community highlights, the posts suggested
  beside a post, and Old Reddit. On a spoiler's own page, its comments hide
  with it. Hidden posts do not count toward the scroll limit.

### Changed

- FrontFilter asks for `declarativeNetRequestWithHostAccess` instead of
  `declarativeNetRequest`. Its navigation rules still block the same pages,
  but they can act only on Reddit, where it already has access, and the
  browser no longer warns that it can "block content on any page".
- The settings page and the block page have a new design, and the settings
  page's tabs follow what you want to do. **Block** holds the blocked pages
  and subreddits, the Block buttons and the block page's options.
  **Filter** hides suggestions, ads, sensitive posts, and posts and comments
  by keyword, flair or user. **Simplify** holds the scroll and comment
  limits, and hides parts of Reddit's pages. **Settings** keeps the theme,
  backups, and the version and project links. Settings, filters and
  exported configurations are unchanged.
- Subreddit rules' modes are called **Front page** and **Everywhere**, for
  HOME and ALL, which read as Reddit's own Home feed and r/all.
- Exceptions are in the list of the rules they override: **Subreddits**
  holds blocked and allowed subreddits, **Keywords** hidden and allowed
  keywords, and **Post flairs** hidden and allowed flairs. A rule's badge
  says whether it blocks or hides, as **Front page**, **Everywhere** or
  **Hidden**, or allows, as **Allowed**, and changes it. A `+` typed or
  pasted before a rule, as in `+worldnews`, makes it an exception. Settings
  and exported configurations are unchanged.
- Subreddit exceptions take patterns, as rules do: `+ask*` allows every
  subreddit whose name starts with "ask".
- A setting whose name does not say it all says the rest below it, instead
  of behind a **?** button. The **?** buttons that remain show how to write
  a list's rules, with examples.
- On Reddit, the **Block** tab opens with a card for the page in front,
  which says how many posts and comments your filters hide on it, and keeps
  up as the page changes. On a subreddit, it also says whether your rules
  block or allow it, and offers **Block** and **Allow**. It replaces the
  **Add current** buttons, and every list now has one **Add** button.
- A list of more than 8 rules shows its first 6, with **Show all** and a
  field that searches it, ignoring case and accents. Rules just added,
  pasted or merged always show.
- A switch whose sections are only partly on says how many, as in "2 of 6
  hidden". Rules take less space, text is easier to read in both color
  modes, and switches and tabs show in high contrast modes.
- Keywords match whole words and ignore accents: `ai` no longer hides
  "said", and `perche` hides "Perché". A `*` at an end lets a keyword match
  inside words there, as in `spoiler*` or `*ai*`. In Chinese, Japanese,
  Korean and Thai text, keywords still match inside words. Keywords that
  differ only in their accents, such as `perche` and `perché`, are one
  keyword.
- Keywords you already have keep hiding what they hid: on update, FrontFilter
  adds `*` to their ends, so `ai` becomes `*ai*`. Remove the stars to match
  whole words only. Configurations exported by earlier versions import the
  same way. A keyword that was text between slashes or with a `*` at an end,
  such as `/r/`, becomes a regular expression that finds that text.
- The settings page's help texts are shorter, and each shows from the **?**
  button next to the setting or list it explains.

### Fixed

- **Block**, on the settings' card for the subreddit in front, shows the
  block page at once, also when the page was opened before FrontFilter was
  installed, updated or reloaded: such a page stayed until reloaded.
- A link from another website to a blocked Reddit page shows the block
  page, instead of the browser's error page.
- **Everywhere** rules also hide crossposts of the subreddit's posts from
  other subreddits and feeds, and the scroll limit no longer counts them.
- A rule, number or website address typed in the settings is saved when
  the settings close right after typing, as when their tab is closed: it
  was lost.

## 2.4.0 - 2026-10-12

### Added

- Block users from the **Filters** tab, by name, `u/name` or profile URL.
  Their posts and comments, with the replies to those comments, are hidden
  on every Reddit page, Old Reddit included, their posts never count toward
  the scroll limit, and their profile pages are blocked.

## 2.3.1 - 2026-10-02

### Changed

- The block page names the rule that blocks a page only when it is a
  pattern, such as `*news*`, and its buttons read **Go back**, **Open
  settings** and **Undo block**.
- In the settings, a subreddit, keyword or flair added twice merges into one
  row, and entries that cannot be used, such as a blocked subreddit with
  spaces or a flair over 100 characters, are explained instead of being
  cleared silently.
- Screen readers no longer announce the FrontFilter logo next to its name.
- FrontFilter does less work on long feeds: it reads a post again only when
  the post or the settings change, and changes to timestamps, counters and
  menus no longer make it go over the page.

### Fixed

- A post that links to a thread in a subreddit blocked in ALL mode is no
  longer hidden as if it were from that subreddit.
- A user profile typed as a subreddit rule, such as `u/name`, is reported as
  invalid instead of blocking or allowing the subreddit r/u, and posts from
  user profiles no longer count as posts from r/u. So is a prefix typed
  alone, such as `r/` or `u/`.
- **+ Add current** reports that it found no subreddit on tabs outside
  Reddit, instead of doing nothing.
- In Chrome and Edge, a subreddit rule too complex for the browser to check
  before a page loads, such as a long HOME rule or a pattern with several
  `*` wildcards, no longer stops every other page block, such as Popular,
  from applying. That rule blocks its pages once they load.
- The settings page shows changes made elsewhere while it is open, such as
  with a **Block** button, **Undo block** or another settings window, and
  saving a list there no longer undoes them.
- Keyword filters check a comment again when its text changes, so a comment
  whose text arrives after it appears is hidden too.
- Turning **Disable video autoplay** off restores each video's autoplay
  settings as Reddit set them, values included.

## 2.3.0 - 2026-10-01

### Added

- FrontFilter is available for Microsoft Edge 121 or later, from Microsoft
  Edge Add-ons.

### Changed

- A group's main switch, such as **Hide navbar**, shows a mixed state while
  only some of its parts are hidden, instead of a summary. Turning it off
  turns its parts off too, comment replies included.
- Each subreddit has at most one block rule. When rules for the same
  subreddit differ, ALL wins over HOME, and a one-click **Block** turns a
  HOME rule into ALL; undo turns it back.

### Fixed

- Turning **Disable video autoplay** off starts videos already on screen,
  and later ones as they scroll into view.
- **Hide usernames** no longer hides the post author's avatar in subreddit
  feeds.

## 2.2.0 - 2026-10-01

### Added

- Hide ads and promoted posts.
- Hide votes, karma, awards, avatars and usernames, all at once or one by one.
- Hide suggested posts in the Home feed: posts from communities you have not
  joined.
- Hide posts by flair, with `*` wildcards.
- Keyword filters also hide the comments that contain a keyword, with their
  replies.
- Optional one-click **Block** buttons on feed posts and subreddit pages, with
  undo.

### Changed

- Grouped controls, such as the navbar and left sidebar sections, collapse
  under their main switch and summarize what they hide.
- Links point to the project's new repository, and the privacy policy is
  rewritten.

### Fixed

- Comments that link to a subreddit blocked in ALL mode are no longer hidden.
- Hidden parts of Reddit, such as the navbar or ads, no longer show briefly
  while a page loads.
