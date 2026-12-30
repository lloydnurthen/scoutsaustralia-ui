# Changelog

What changed in each release of `@scoutsaustralia/ui`. Releases are also tagged on GitHub with notes made from the merged pull requests.

While the version starts with `0.`, a change to the middle number (`0.4.5` to `0.5.0`) can need small changes in the app, so read its entry first. A change to the last number is a fix and is always safe to take.

## 0.7.0

The whole library now follows the [Shared component set](https://claude.ai/artifact/GMAWrjQVrjH7pvrdCBtQcW). Every part has a new look, 30 parts are new, and nothing an app imports was taken away. Apps stay on their current version until they're moved.

### Added

- **Dates:** EventList, EventTime and TimeZoneField. YearGrid shows teams under teams, and each block can close.
- **Forms:** PhoneField (mobiles, landlines, 13, 1300 and 1800 numbers, and numbers from overseas), NumberField, PasswordField, TagPicker, SearchBar, FileRow and ChosenImage. TextField can count characters, checkboxes can be part ticked, and Select can group its choices.
- **Lists:** ImageCard, FilterPills, ReorderList, ExpandableRow, History, Key, SelectionBar and ShowMore. Table columns can hold numbers and sort, and a table can be loading or empty.
- **Pages:** PageFrame, PageSection, SectionLinks, SkipLink, FeatureBanner and AnnouncementBar.
- **Small parts:** TextLink, Popover, GlossaryTerm, Tooltip, AvatarGroup and AddChip, and 20 more icons. ActionMenu can group its items, tick the chosen one and turn one off. Tabs, filter pills and segmented switches can be turned off too.
- **TopBar:** `tone="white"`, `placesSide`, and an app switcher that opens from the app's name.
- **Colours:** each has a light value and a dark one in `tokens/tokens.json`, named for what it does, such as `--sa-surface` and `--sa-heading`. The older names still work.

### What apps need to do

1. **Button words are sentence case now.** Change "Save Changes" to "Save changes".
2. **Fonts are one file.** `NunitoSans-Variable.woff2` replaces the five `.ttf` files. If an app copies or preloads the old files by name, change those lines.
3. **Logos are SVG and built in.** Leave out `logoSrc` on TopBar and Footer unless the app has its own logo.
4. **If the app copies our HTML, copy it again** from each docs page's Markup section. These parts changed the most: TopBar, AccountMenu, AppSwitcher, Footer, YearGrid, NotificationList, NotificationSettings, FileUpload and MemberCard. If the app names our classes in its own HTML, CSS or tests, look for the ones under [Class names that are gone](#class-names-that-are-gone-in-070).
5. **Section colours** are `--sa-joey`, `--sa-cub`, `--sa-scout`, `--sa-venturer` and `--sa-rover`. They replace `--sa-section-joeys`, `--sa-section-cubs`, `--sa-section-scouts`, `--sa-section-venturers` and `--sa-section-rovers`. The five `--sa-on-section-` colours are gone too, because words no longer sit on a Section's colour.
6. **YearGrid** takes teams under a team as `rows` inside a row.
7. **Toggle has no On and Off words beside it.** Take out `onLabel` and `offLabel`.
8. **Pagination shows "Page 3 of 12" between Previous and Next.** Add `numbers` to keep a link for each page. For browsing a long list, use ShowMore.
9. **An information Toast is words only,** with no icon or close button. Use the success, warning or error tone for the others.

### Class names that are gone in 0.7.0

These are no longer in our HTML or our styles:

| Part | Gone | Use now |
| --- | --- | --- |
| AccountMenu, AppearanceChoice | `sa-avatar--account` | `sa-avatar--36` |
| AccountMenu, AppearanceChoice | `sa-appearance__title`, `sa-appearance__text`, `sa-appearance__detail` | Nothing. The words sit straight in the choice |
| FileUpload | `sa-upload__button`, `sa-upload__status` | `sa-upload__zone`, with the words in `sa-upload__words` |
| Footer | `sa-footer__text` | `sa-footer__words` |
| MemberCard | `sa-member__status` | Nothing. The status sits beside the Section |
| NotificationList | `sa-inbox__empty` | EmptyState |
| TextArea | `sa-textarea__count` | `sa-field__count`, inside `sa-field__foot` |
| Toggle | `sa-toggle__word` | Nothing. The words On and Off have gone |
| YearGrid | `sa-year__cards`, `sa-year__card`, `sa-year__card-group`, `sa-year__card-title` | `sa-year__list`, `sa-year__team`, `sa-year__list-group`, `sa-year__team-name` |
| YearGrid | `sa-year__entry`, `sa-year__entry--struck` | `sa-year__day`, `sa-year__day--struck` |
| YearGrid | `sa-year__group`, `sa-year__group-title` | `sa-year__heading`, and `sa-year__list-heading` on a phone |
| YearGrid | `sa-year__mon`, `sa-year__months`, `sa-year__month--none` | Nothing. The month is part of each date on a phone |

These are still in our HTML, but have no style of their own: `sa-account-menu__title`, `sa-chip--removable`, `sa-date__sel--month`, `sa-filters__count`, `sa-link-menu__title`, `sa-steps__dot--started`, `sa-steps__dot--todo`, `sa-toast--info` and `sa-upload__box`.

## 0.5.0

### Added

- **Appearance in the account menu.** Behind the photo, just above Sign Out: Automatic (follows the device, the default), Light and Dark, as a radio group. Each choice is a 48px row, works with the keyboard (arrow keys move between them) and is read out as one group called "Appearance". It meets WCAG 2.2 AA in both themes.
- The choice is kept on the device only, in localStorage under `sa-theme`. Nothing goes to a server and nothing about the person is stored. Light and Dark set `data-theme` on the html element; Automatic removes it, so the system setting decides. Every Scout App shares the key, so a choice carries across apps on the same site, and other open tabs follow it.
- `themeScript`: a tiny script for the first line of the page's head, so a stored choice applies before the first paint, with no flash of the wrong theme. It also makes the radio buttons work on server-rendered pages with no React. `themeScriptHash` is its `sha256-` hash, for a Content Security Policy's script-src.
- `AppearanceChoice`, for an app that also wants the choice on its own settings page, and `getThemeChoice`, `setThemeChoice`, `applyThemeChoice` and `THEME_STORAGE_KEY`.
- `AccountMenu` takes `appearance={false}` to leave the choice out. It's on by default, so every app offers it in the same place.
- Stories: Appearance, Appearance on phone, Appearance keyboard focus and Without appearance. The Navigation rule now says where Appearance lives.

### What apps need to do

1. Put `themeScript` first in the page's head, before the styles. In Next.js (App Router), add it in the root layout's head and put `suppressHydrationWarning` on the html element, because the script changes it before React loads. The AccountMenu docs page shows the exact code.
2. If the app has a Content Security Policy, add `themeScriptHash` to script-src, quotes included.
3. Stop pinning `data-theme` on the html element (such as `data-theme="light"`). A pinned theme overrules Automatic for everyone who hasn't chosen.

Without the head script, the choice still works, but a stored Light or Dark applies only once React has loaded. On a page that blocks every script, the Appearance group is hidden, because it couldn't do anything.

## 0.4.5

- Button words are Title Case, with the small-words rule (PR 65).

## 0.4.4

- A test guards the iPhone top bar fix (PR 63).

## 0.4.3

- The top bar is sticky, so the strip behind the iPhone clock stays navy (PR 61).

## 0.4.2

- Fixed the light bar above the top bar in iPhone home-screen apps (PR 59).

## 0.4.1

- Fixed the white blur above the top bar on iPhones (PR 57).

## 0.4.0

- Stacked ButtonRow for cards, and form buttons line up (PR 55).
