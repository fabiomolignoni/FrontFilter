/**
 * Reddit's markup as FrontFilter relies on it: component names, attributes,
 * slots and test IDs, never translated text. When Reddit changes, update
 * this file and the fixtures in tests/fixtures (see CONTRIBUTING.md).
 * feed-bridge.js runs in the page and keeps its own copy of the feed names,
 * and feed-limit.css of the names the feed and comment limits hide.
 */
FrontFilter.SELECTORS = (() => {
  const join = (selectors) => selectors.join(", ");

  // Posts: modern cards, older layouts and Old Reddit. Fallbacks only
  // locate posts and are never treated as their outer element.
  const POST_ROOTS = join([
    '[data-testid="post-container"]',
    '[data-testid="post"]',
    "[data-post-id]",
    ".Post",
    "shreddit-post",
    ".thing",
    "article",
    '[role="article"]',
    ".post-container",
  ]);
  const POSTS = join([POST_ROOTS, '[data-click-id="body"]', "[data-ks-id]"]);
  const POST_PERMALINK = 'a[href*="/comments/"]';
  const POST_TITLE = join([
    '[slot="title"]',
    '[data-testid="post-title"]',
    '[data-testid="post-title-text"]',
    '[data-adclicklocation="title"]',
    'a[id^="post-title"]',
    "a.title",
    'h1[id^="post-title"]',
    "h2",
    "h3",
  ]);
  const POST_BODY = join([
    '[slot="text-body"]',
    '[data-post-click-location="text-body"]',
    '[data-testid="post-content"]',
    '[data-testid="post-body"]',
    '[data-click-id="text"]',
    "shreddit-post-text-body",
    ".usertext-body .md",
  ]);
  const POST_FLAIR = "shreddit-post-flair, .linkflairlabel";
  // Posts and comments name their author, spelled as the user chose:
  // modern Reddit on each post and comment, Old Reddit on each .thing, its
  // posts and comments alike.
  const AUTHOR = "author";
  const OLD_AUTHOR = "data-author";

  const COMMENT_LAYOUTS = join([
    "shreddit-comment",
    "shreddit-comment-tree",
    '[data-testid="comment"]',
    '[data-testid="comment-tree"]',
    ".Comment",
    ".comment",
  ]);
  const COMMENT_ACTIONS = join([
    '[data-action-bar-action="comments"]',
    '[data-post-click-location="comments-button"]',
    '[name="comments-action-button"]',
    '[data-click-id="comments"]',
    "a.comments",
  ]);

  // Promoted cards match the scroll limit's ad classification, so hidden
  // ads never count toward the limit either way.
  const PROMOTED_ATTRIBUTES = Object.freeze([
    "is-promoted",
    "promoted",
    "data-promoted",
    "data-shreddit-promoted",
  ]);
  const PROMOTED_POSTS = join([
    "shreddit-ad-post",
    '[data-testid="ad-container"]',
    ...PROMOTED_ATTRIBUTES.map((name) =>
      `shreddit-post[${name}]:not([${name}="false" i]):not([${name}="0"])`
    ),
  ]);
  const PROMOTED_ARTICLES = `article:has(> :is(${PROMOTED_POSTS}))`;

  // Reddit marks every recommended Home post with the reason it was picked,
  // including ones whose "Suggested"/"Because you..." label is hidden. The
  // attribute is language-independent; posts from joined communities lack it.
  const SUGGESTED_POSTS = 'shreddit-post[recommendation-source]:not([recommendation-source=""])';
  const SUGGESTED_ARTICLES = `article:has(> ${SUGGESTED_POSTS})`;

  // Search results for posts, in either of Reddit's layouts: with a test ID
  // of their own, or with one on the content preview they hold. Given a
  // test of a result, the results that pass it, and the divider after each.
  const SEARCH_POSTS = `search-telemetry-tracker:is(${join([
    '[data-testid="search-sdui-post"]',
    ':has(> [data-testid="search-post-with-content-preview"])',
  ])})`;
  const searchPosts = (test) => [`${SEARCH_POSTS}${test}`, `${SEARCH_POSTS}${test} + hr`];

  // Reddit tags posts NSFW or spoiler with boolean attributes of the post,
  // ads included, present when true, and Old Reddit with a class: neither
  // is translated text. A tag hides its posts wherever they show: in feeds
  // with their wrapper and divider, elsewhere as its other selectors find
  // them. On a tagged post's own page, which holds the post, its comments
  // and other posts, its comments hide too, since they belong to it. Each
  // selector gets a CSS rule of its own.
  function taggedContent({ attributes, oldThings, others }) {
    const posts = `:is(shreddit-post, shreddit-ad-post):is(${
      attributes.map((name) => `[${name}]`).join(", ")
    })`;
    const articles = `article:has(> ${posts})`;
    const postPage = `main:has(> ${posts})`;
    return Object.freeze({
      postAttributes: Object.freeze(attributes),
      content: Object.freeze([
        posts,
        articles,
        `shreddit-feed :is(${posts}, ${articles}) + hr`,
        ...others,
        oldThings,
      ]),
      postPage,
      comments: Object.freeze([
        `${postPage} :is(comment-body-header, shreddit-comment-tree-stats, shreddit-comment-tree)`,
        `.content:has(> .sitetable > ${oldThings}) > .commentarea`,
      ]),
    });
  }

  // Elements that describe a post in their tracking data name, as JSON,
  // whether it is NSFW, and some whether its community is; search results
  // also whether it is a spoiler.
  const tracked = (field) => `[data-faceplate-tracking-context*='"${field}":true']`;
  // Posts suggested beside a post show their spoiler tag with Reddit's
  // caution icon, which no other tag uses.
  const SPOILER_TAG = '.content-tags [icon-name="caution-fill"]';

  const NAVBARS = [
    "#header",
    "#shreddit-header",
    "reddit-header-large",
    "reddit-header-small",
    "shreddit-app > header",
    'header[role="banner"]',
  ];
  const NAVBAR_SCOPES = [...NAVBARS, "nav.h-header-large"];
  const inNavbar = (selectors) =>
    join(NAVBAR_SCOPES.flatMap((scope) => selectors.map((selector) => `${scope} ${selector}`)));

  // Posts and comments by some authors, given a test of an author
  // attribute, such as [author="name" i]. Feed posts take their article
  // wrapper and the divider after it.
  function byAuthors(test) {
    const posts = `shreddit-post${test(AUTHOR)}`;
    const articles = `article:has(> ${posts})`;
    return Object.freeze([
      posts,
      articles,
      `shreddit-feed :is(${posts}, ${articles}) + hr`,
      `shreddit-comment${test(AUTHOR)}`,
      `.thing${test(OLD_AUTHOR)}`,
    ]);
  }

  // Home's feeds, For You and Following, are tabs above its feed. Each tab
  // names its feed by a token, and the tab selected has an attribute of its
  // own; the tabs name the feed they switch, which Reddit reloads in place,
  // at the same address. The loader of a feed's next page names the feed
  // its posts are from, in its address.
  const FEED_TABS = "shreddit-feed-tabs";
  const FEED_TOKEN = "data-feed-token";
  const SELECTED_TAB = "faceplate-tab-selected";
  const feedTab = (token) => `${FEED_TABS} [${FEED_TOKEN}="${token}"]`;
  const loaderOfFeed = (token) => `faceplate-partial[slot="load-after"]:is(${
    ["?", "&"].flatMap((start) => [
      `[src*="${start}feed=${token}&"]`,
      `[src$="${start}feed=${token}"]`,
    ]).join(", ")
  })`;
  // The feed while it shows For You: from the start, as Reddit's page has
  // the tabs before the posts, and until Reddit has replaced its posts,
  // which it does after selecting the other tab.
  const FOR_YOU_FEEDS = [
    `main:has(${feedTab("for-you")}[${SELECTED_TAB}]) shreddit-feed`,
    `shreddit-feed:has(> ${loaderOfFeed("for-you")})`,
  ];

  // Links to a main page, by path or full URL, with optional sorts and query.
  function linksTo(path) {
    return ["", "https://www.reddit.com"].flatMap((origin) => [
      `a[href="${origin}${path}" i]`,
      `a[href^="${origin}${path}/" i]`,
      `a[href^="${origin}${path}?" i]`,
    ]);
  }

  return Object.freeze({
    subredditLink: 'a[href*="/r/"]',
    // Posts that statistics do not read: Old Reddit's posts and comments,
    // each a .thing, and search results.
    uncountedPosts: join([".thing", SEARCH_POSTS]),

    post: Object.freeze({
      roots: POST_ROOTS,
      any: POSTS,
      // Comments share some post markers, such as role="article" on their
      // <details> and Old Reddit's .thing; comment filters handle them.
      candidates: `:is(${POSTS}):not(:is(${COMMENT_LAYOUTS}), :is(${COMMENT_LAYOUTS}) *)`,
      permalink: POST_PERMALINK,
      // Comment permalinks also contain /comments/ and comment pages hold
      // one per comment: exclude them in the selector engine.
      permalinkOutsideComments: `${POST_PERMALINK}:not(:is(${COMMENT_LAYOUTS}) *)`,
      subredditAttributes: Object.freeze([
        "subreddit-name",
        "subreddit-prefixed-name",
        "data-subreddit",
        "data-subreddit-prefixed",
      ]),
      // A crosspost card shows the post it shares, under its own title. The
      // content link names that post, and so the subreddit it is from: a
      // relative permalink, as /r/name/comments/id/slug/. Other posts can
      // link to Reddit threads too, so only crossposts are read this way.
      crossposts: '[is-crosspost], [post-type="crosspost" i]',
      crosspostSourceAttribute: "content-href",
      titleAttributes: Object.freeze(["post-title", "data-title"]),
      title: POST_TITLE,
      bodyAttributes: Object.freeze(["post-body", "data-post-body"]),
      body: POST_BODY,
      flair: POST_FLAIR,
      authorAttributes: Object.freeze([AUTHOR, OLD_AUTHOR]),
      // The text filters read; other text, such as timestamps, can change
      // without changing what filters see.
      text: join([POST_TITLE, POST_BODY, POST_FLAIR]),
      promotedAttributes: PROMOTED_ATTRIBUTES,
      adCards: 'shreddit-ad-post, [data-testid="ad-container"]',
      adMarkers: 'shreddit-ad-post, [data-testid="promoted-label"]',
      recommendationAttribute: "recommendation-source",
    }),

    comment: Object.freeze({
      layouts: COMMENT_LAYOUTS,
      actions: COMMENT_ACTIONS,
      layoutsAndActions: join([COMMENT_LAYOUTS, COMMENT_ACTIONS]),
      replies: join([
        'shreddit-comment[depth]:not([depth="0"])',
        'shreddit-comment-tree[depth]:not([depth="0"])',
        'shreddit-comment[parent-id^="t1_"]',
        'shreddit-comment[parentid^="t1_"]',
        "shreddit-comment shreddit-comment",
        'shreddit-comment [slot="children"]',
        '[data-testid="comment"][data-depth]:not([data-depth="0"])',
        '[data-testid="comment"][depth]:not([depth="0"])',
        '[data-testid="comment"][data-parent-id^="t1_"]',
        '[data-testid="comment"] [data-testid="comment"]',
        '[data-testid="comment"] [data-testid="comment-children"]',
        ".Comment .Comment",
        ".comment .comment",
        ".comment > .child",
      ]),
      // Changes inside these regions cannot add or alter posts.
      regions: "shreddit-comment-tree, shreddit-comment, .commentarea",
      modern: "shreddit-comment",
      modernBody: '[slot="comment"]',
      oldClassName: "thing comment",
      oldBody: ":scope > .entry .usertext-body",
      // Comments that keyword filters read, and the text they read.
      filtered: "shreddit-comment, .thing.comment",
      bodies: '[slot="comment"], .comment .usertext-body',
      // The modern feed action row lives in each card's shadow root, an
      // ad's too.
      actionShadowHosts: Object.freeze(["shreddit-post", "shreddit-ad-post"]),
      // A post's comments, in a tree: its top-level comments, each holding
      // its replies, with ad slots between them. At its end, outside every
      // comment, a loader brings the next top-level comments, by itself as
      // the reader scrolls near it and then on a click. Loaders inside a
      // comment bring more of its replies.
      tree: "shreddit-comment-tree",
      mainTree: "main shreddit-comment-tree",
      treeAds: "shreddit-comment-tree-ad",
      moreComments: 'faceplate-partial[src*="/more-comments/"]',
      authorAttribute: AUTHOR,
    }),

    // Component names and tracking attributes follow EasyList and AdGuard's
    // Reddit rules. Each gets a CSS rule of its own, so one the browser
    // rejects cannot disable the others.
    ads: Object.freeze([
      PROMOTED_POSTS,
      PROMOTED_ARTICLES,
      // Feed items are followed by a divider; drop it to avoid a double line.
      `shreddit-feed :is(${PROMOTED_POSTS}, ${PROMOTED_ARTICLES}) + hr`,
      "shreddit-comments-page-ad",
      "shreddit-comment-tree-ad",
      'shreddit-async-loader[bundlename="sidebar_ad"]',
      // Old Reddit adds 1px promoted placeholders that must stay in place.
      '.promotedlink:not([style^="height: 1px;"])',
      `[data-faceplate-tracking-context*='"promoted":true']`,
      'div[data-before-content="advertisement"]',
    ]),

    suggestedPosts: Object.freeze([
      SUGGESTED_POSTS,
      SUGGESTED_ARTICLES,
      `:is(${SUGGESTED_POSTS}, ${SUGGESTED_ARTICLES}) + hr`,
    ].map((selector) => `shreddit-feed ${selector}`)),
    // Suggested communities, which a feed shows between dividers, as it
    // does posts: the one after them goes with them.
    suggestedCommunities: Object.freeze([
      "in-feed-community-recommendations",
      "shreddit-feed in-feed-community-recommendations + hr",
    ]),
    byAuthors,

    // Posts tagged NSFW, or from communities tagged NSFW.
    nsfw: taggedContent({
      attributes: ["nsfw", "subreddit-nsfw"],
      oldThings: ".thing.over18",
      others: [
        // A community's highlighted posts, in a carousel.
        "community-highlight-card[nsfw]",
        "li:has(> a > community-highlight-card[nsfw])",
        // Posts suggested beside a post, in the right rail.
        `reddit-pdp-right-rail-post${tracked("nsfw")}`,
        `li:has(> reddit-pdp-right-rail-post${tracked("nsfw")})`,
        // Search results, whose tracking data names the post's community too.
        ...searchPosts(tracked("nsfw")),
        ".search-result:has(.nsfw-stamp)",
      ],
    }),
    // Posts tagged spoiler.
    spoilers: taggedContent({
      attributes: ["spoiler"],
      oldThings: ".thing.spoiler",
      others: [
        "community-highlight-card[spoiler]",
        "li:has(> a > community-highlight-card[spoiler])",
        // The right rail's tracking data does not name spoilers: only
        // their tag does.
        `reddit-pdp-right-rail-post:has(${SPOILER_TAG})`,
        `li:has(> reddit-pdp-right-rail-post ${SPOILER_TAG})`,
        ...searchPosts(tracked("spoiler")),
        ".search-result:has(.spoiler-stamp)",
      ],
    }),

    // Identifiers come from Reddit's component markup (slots, tracking nouns
    // and test IDs). Subreddit icons are not user avatars.
    socialSignals: Object.freeze({
      hideVotes: Object.freeze([
        // Modern vote controls render in shadow roots; see shadowSignals.
        // Old Reddit keeps arrows and score in the middle column, and
        // repeats comment scores in the tagline.
        ".thing div.midcol",
        ".comment p.tagline span.score",
      ]),
      hideKarma: Object.freeze([
        // Profile cards wrap the number in a paragraph; user hover cards do not.
        'div:has(> p > [data-testid="karma-number"])',
        'div:has(> [data-testid="karma-number"])',
        '[data-testid="karma-number"]',
        '[noun="karma_help"]',
        "#header-bottom-right .user span",
      ]),
      hideAwards: Object.freeze(["award-button"]),
      hideAvatars: Object.freeze([
        'shreddit-comment [noun="comment_author_avatar"]',
        '[noun="user_profile"] [avatar]',
        'faceplate-hovercard[data-id="user-hover-card"] [slot="content"] [avatar]',
      ]),
      hideUsernames: Object.freeze([
        // Feed posts show the author's avatar beside the name, in its slot.
        'shreddit-post [slot="authorName"] [data-testid="nameplate"]',
        'shreddit-comment [noun="comment_author"]',
        ".entry .tagline .author",
      ]),
    }),
    // What hides with both the author's name and avatar: their slot, then
    // empty, and in a subreddit's feed, whose posts' credit bar leads with
    // it, the separator before the time, when only elements that show
    // nothing precede it: the slot, the author's flair while hidden, and
    // the moderator's or admin's tag of a post not distinguished. An
    // avatar left alone keeps the separator, as the author's name would.
    // A comment's line names the author, then may tag them, as OP, before
    // its separator: the separator right after the name goes.
    hiddenAuthor: Object.freeze([
      'shreddit-post [slot="authorName"]',
      `shreddit-post [slot="credit-bar"] [slot="authorName"] ~ .created-separator:not(:not(${join([
        '[slot="authorName"]',
        "author-flair-event-handler[hidden]",
        'shreddit-async-loader[bundlename="distinguished_post_tags"]:not(:has(> [distinguished-as]:not([distinguished-as=""])))',
      ])}) ~ *)`,
      'shreddit-comment [slot="commentMeta"] :has([noun="comment_author"]) + [aria-hidden="true"]',
    ]),
    // Vote buttons, scores and post awards render inside these components'
    // shadow roots, ads' included. The whole vote group goes, so no empty
    // pill is left, unless its wrapper also holds other actions; the
    // individual controls are then hidden on their own.
    shadowSignalHosts: Object.freeze(["shreddit-post", "shreddit-ad-post", "shreddit-comment-action-row"]),
    shadowSignals: Object.freeze({
      hideVotes: Object.freeze([
        ':has(> button[upvote]):not(:has(slot, award-button, [data-post-click-location="comments-button"], [name="comments-action-button"]))',
        // A post's row of actions spaces them with a gap, and holds its
        // vote group in a wrapper of its own: left empty, the wrapper would
        // still take a gap before the next action.
        ":has(> shreddit-vote-animations:only-child)",
        ".rpl-vote-button-group",
        "button[upvote]",
        "button[downvote]",
        "button[upvote] ~ span:has(faceplate-number)",
      ]),
      hideAwards: Object.freeze(["award-button"]),
    }),

    navbar: Object.freeze({
      root: join(NAVBARS),
      sections: Object.freeze({
        hideNavbarMenu: inNavbar([
          "#hamburger-button-tooltip",
          "#navbar-menu-button",
          "rpl-tooltip:has(#navbar-menu-button)",
        ]),
        hideNavbarSearch: inNavbar([
          'faceplate-loader[name^="SearchInputDesktop_"]',
          "search-dynamic-id-cache-controller",
          "reddit-search-large",
          "reddit-search-small",
        ]),
        hideNavbarChat: inNavbar([
          '[data-part="chat"]',
          "reddit-chat-header-button",
          "#header-action-item-chat-button",
        ]),
        hideNavbarNotifications: inNavbar([
          '[data-part="inbox"]',
          "#notifications-inbox-button",
        ]),
        hideNavbarProfile: inNavbar([
          "div:has(> rpl-dropdown #expand-user-drawer-button)",
          "rpl-dropdown:has(#expand-user-drawer-button)",
          "#expand-user-drawer-button",
        ]),
        hideNavbarOthers: inNavbar([
          '[data-part]:not([data-part="chat"]):not([data-part="inbox"]):not([data-part="menu"]):not([data-part="search"]):not([data-part="profile"]):not([data-part="logo"]):not(:has(#reddit-logo)):not(:has(#navbar-menu-button)):not(:has(reddit-search-large)):not(:has(reddit-search-small)):not(:has(#expand-user-drawer-button))',
        ]),
      }),
      logo: inNavbar([
        "#reddit-logo",
        "a:has(#reddit-logo)",
        '[data-part="logo"]',
        'a:has([data-part="logo"])',
      ]),
      // Shreddit reserves space for its fixed navbar separately from the
      // header itself; resetting both variables at their roots collapses
      // padding and sticky offsets.
      layoutVariables: Object.freeze(["--shreddit-header-height", "--header-height"]),
      layoutRoots: ":root, body, shreddit-app",
    }),

    // These structural identifiers are stable across Reddit locales. The
    // async placeholders are included so a hidden section cannot flash
    // while it is loading.
    leftSidebar: (() => {
      // Each section's markers: its placeholder and what it renders, beside
      // the sidebar's dividers. Sections known only by what they hold are
      // added below: a divider's selector cannot test what they hold.
      const markers = {
        hideLeftSidebarGames: [
          'faceplate-loader[name^="LeftNavGamesSection_"]',
          'faceplate-tracker[noun="games_drawer"]',
        ],
        hideLeftSidebarCustomFeeds: ['faceplate-loader[name^="LeftNavMultiredditsSection_"]'],
        hideLeftSidebarRecent: [
          'faceplate-loader[name^="LeftNavRecentSection_"]',
          "#recent-communities-section",
        ],
        hideLeftSidebarCommunities: ['faceplate-loader[name^="LeftNavCommunitiesSection_"]'],
        hideLeftSidebarResources: ['faceplate-loader[name^="LeftNavResourcesSection_"]'],
      };
      const holding = {
        hideLeftSidebarCustomFeeds: [
          'faceplate-expandable-section-helper:has(> details > summary[aria-controls="multireddits_section"])',
        ],
        hideLeftSidebarCommunities: [
          'faceplate-expandable-section-helper:has(> details > summary[aria-controls="communities_section"])',
        ],
        hideLeftSidebarResources: [
          'faceplate-expandable-section-helper:has(faceplate-tracker[noun="resources_menu"])',
        ],
      };
      const inSidebar = (selectors) => join(selectors.map((selector) => `#left-sidebar ${selector}`));
      return Object.freeze({
        root: join(["#left-sidebar-container", "#left-sidebar"]),
        sections: Object.freeze(Object.fromEntries(Object.entries(markers).map(([setting, own]) =>
          [setting, inSidebar([...own, ...(holding[setting] || [])])]))),
        // Dividers part the sections in groups, each in front of its own:
        // one whose sections all hide goes with them.
        divider: "#left-sidebar hr",
        sectionMarkers: Object.freeze(Object.fromEntries(Object.entries(markers).map(([setting, own]) =>
          [setting, join(own)]))),
        // Its links to the main pages render in this component's shadow root.
        topSection: "left-nav-top-section",
        topSectionInPage: "#left-sidebar left-nav-top-section",
      });
    })(),

    mainPageLinks: Object.freeze({
      blockHomepage: Object.freeze([
        'a[href="/" i]',
        'a[href^="/?" i]',
        'a[href="https://www.reddit.com/" i]',
        'a[href^="https://www.reddit.com/?" i]',
        ...FrontFilter.LISTING_SORTS.flatMap((sort) => linksTo(`/${sort}`)),
      ]),
      blockPopular: Object.freeze(linksTo("/r/popular")),
      blockExplore: Object.freeze(linksTo("/explore")),
      blockNews: Object.freeze(linksTo("/news")),
    }),

    feedTabs: Object.freeze({
      tabs: FEED_TABS,
      tokenAttribute: FEED_TOKEN,
      selectedAttribute: SELECTED_TAB,
      selected: `[${FEED_TOKEN}][${SELECTED_TAB}]`,
      tab: (token) => `[${FEED_TOKEN}="${token}"]`,
      // The tabs' attribute that names, as a selector, the feed they switch.
      feedAttribute: "feed",
      forYou: "for-you",
      following: "following",
      // The tabs, the group that selects a tab on a click, and the feed:
      // a tab switches the feed once the three are defined.
      components: Object.freeze([FEED_TABS, "faceplate-tabgroup", "shreddit-feed"]),
    }),
    // What hides while For You is blocked: its tab, and its posts while
    // they show, with the loader of their next page, but not the
    // placeholder Reddit shows while it reloads the feed.
    forYou: Object.freeze([
      feedTab("for-you"),
      ...FOR_YOU_FEEDS.map((feed) => `${feed} > :not([slot="loader"])`),
    ]),

    rightSidebar: join([
      "#right-sidebar-container",
      "#right-sidebar",
      ".right-sidebar",
      '[data-testid="right-sidebar"]',
      '[data-testid="right-sidebar-container"]',
      ".side",
      "pdp-right-rail",
      "aside:has(> pdp-right-rail)",
    ]),
    // Panels listing communities; a panel needs links to two subreddits.
    communityPanels: join([
      '[data-testid*="popular-communities" i]',
      "popular-communities",
      "shreddit-popular-communities",
      "#right-sidebar-container",
      '[data-testid*="right-sidebar" i]',
      "aside",
    ]),
    communityListItems: 'li, [role="listitem"]',
    communityItems: '[data-testid*="community" i], [data-testid*="subreddit" i]',

    autoplay: Object.freeze({
      media: "shreddit-player, video",
      player: "shreddit-player",
      attributes: Object.freeze(["autoplay", "autoplay-pref", "muted-autoplay-fallback"]),
    }),

    feed: Object.freeze({
      feed: "shreddit-feed",
      mainFeed: "main shreddit-feed",
      loader: 'faceplate-partial[slot="load-after"]',
      cards: 'shreddit-post, shreddit-ad-post, [data-testid="ad-container"]',
      posts: "shreddit-feed shreddit-post",
      // A post's own page holds the post in main, before its comments and
      // any feed of other posts.
      pagePost: "main > shreddit-post",
      // A card's credit bar names its subreddit, then holds Join and the
      // overflow menu. Reddit lays it out in more than one way, gives some
      // visitors one layout and others another, and puts it inside the
      // grid of slim cards, such as link posts: only its slot and these
      // two components are the same everywhere.
      creditBar: '[slot="credit-bar"]',
      joinButton: "shreddit-join-button",
      // The subreddit's name in the bar opens its hover card, which Reddit
      // fills in, with a Join of its own, once the pointer rests on the
      // name, and hides again when it leaves.
      hovercard: "faceplate-hovercard",
      overflowMenu: 'shreddit-async-loader[bundlename="shreddit_post_overflow_menu"]',
      // Join, notifications and the overflow menu, after Create Post; it
      // names the subreddit. The navbar's own Create button has no such
      // sibling.
      subredditHeaderButtons: "shreddit-subreddit-header-buttons[name]",
    }),
  });
})();
