# wiwi.kiwi theme

The design of [wiwi.kiwi](https://wiwi.kiwi), as a Micro.blog plug-in. A random photo sits behind the title, posts are on panels, each type of post has its own icon and page, and older posts load as you scroll.

It works on its own. If you have another theme such as Mythos installed, this sits in front of it and doesn't change it, so removing this plug-in brings the old design back.

## What you need

- A Micro.blog blog set to English.
- [Auto Resize Photos](https://github.com/iswanz/photos-resize), for smaller copies of photos and for galleries.
- [Photo collections](https://github.com/microdotblog/plugin-collections), for the pop-up when you tap a photo.
- [Search page](https://github.com/microdotblog/plugin-search-page), if you want search.

Also keep any plug-in whose shortcodes your posts or pages use, such as the Apple Music, Spotify and Bookshelf ones. Without them the blog can't rebuild.

### What you no longer need

This theme does these jobs itself, so they can go once you are happy with it:

- **Mythos theme.** Keep it for as long as you want an easy way back.
- **Font Awesome.** The theme draws its own icons.
- **All photos** and **Photos with months.** The theme has its own Photos page.
- **Video streaming.** Micro.blog adds this by itself to blogs with videos, so it may come back. That does no harm, as the theme skips it.

Remove one at a time, and check that the blog still rebuilds.

## Install

1. Sign in to Micro.blog, then open https://micro.blog/account/themes/new?plugin=1 - the new plug-in form.
2. Fill in the form:
   - **Title:** wiwi.kiwi theme
   - **Clone URL:** https://github.com/iswanz/wiwi.kiwi-theme
   - **Site:** choose your blog, if you have more than one.
3. Press **Add plug-in**, then give the blog a few minutes to rebuild.
4. Reload your blog without the browser's saved copy: Ctrl+Shift+R, or Cmd+Shift+R on a Mac.

### Check it is working

- Reload a few times. The photo behind the title should change, and the strip and icons should take its colour. Then open another page. The photo should stay the same.
- Click the icon beside a post's date. It should show every post of that type.
- Scroll down the home page. Older posts should keep arriving. Open one, press Back, and you should land where you were.
- Scroll down a few screens, then up a little. A button to go back to the top should appear.
- Tap a photo in a gallery. The pop-up should open.

## Update

Micro.blog doesn't pick up changes from GitHub by itself. Push the new files, then:

1. Open https://micro.blog/account/themes and click this plug-in's title.
2. Press **Pull from GitHub**, then OK.
3. Give the blog a few minutes to rebuild, then reload it without the browser's saved copy.

## Undo

If Mythos is still installed, uninstall this plug-in in Micro.blog, and the Mythos design comes straight back. If this is your only theme, Micro.blog hides its Uninstall button, so install the theme you want instead first. Your posts, pages, photos, Custom CSS and Custom Footer are never changed.

## Changing things

- **Tagline, Bluesky link and posts per page:** in this plug-in's settings. Posts per page is how many arrive at a time as you scroll. Type `none` for no Bluesky link.
- **Menu button:** its lines are the heading font's own dash. They dip like typewriter keys two seconds after a page opens, then every 20 seconds, until the visitor opens the menu. Then they keep still for the rest of that visit, in every tab. A visit ends after an hour away, as it does for the heading photo. They keep still for anyone who has asked their device for less motion.
- **Small print in the menu:** the Custom Footer box in Micro.blog, as before. An email link there gets its own line, with an envelope. The Bluesky line is added by the theme.
- **More books, more pictures and so on:** a post on its own page has more of the same type underneath, older ones first, with a link to all of them. Four pictures on a phone, six on a bigger screen. Stories, and any type with fewer than four pictures to show, get a short list of titles. More books only has books you have reviewed, once each, with the same small page icon as the Reading page.
- **A gallery for each year:** an address such as `/photos/2026/` shows every picture from your Pictures posts that year on one page, newest first. Tapping one opens the same pop-up as your other galleries, with arrows through the whole year. With Auto Resize Photos 3.4 or later, a line underneath goes to the post. The years are linked at the top of the Photos page, and a new one joins as soon as it has a picture. An address such as `/2026/` lists every post from that year, of any type.
- **Wrong addresses:** make a page in Micro.blog with the title `404`, and type what it should say. The theme only sets how it looks: the heading is huge, the line after it is smaller, and the rest is ordinary text, all centred. It stays out of the menu. For the design it was made for, type `# 404`, `not found` and `[Home](/)`, with a blank line between them. Its heading photo is the first picture on the About page.
- **Dates:** posts show the day of the week, and the year only once that year is over. The pages change over the first time the blog is published in the new year.
- **Via:** to say where you found a link, end a post with a line that is only "via" and a link, such as `via [kottke.org](https://kottke.org)`. The theme moves it up beside the date. A bare address works too, and shows as the name of the site. In your feeds and cross-posts it stays as the last line. If there is anything else on the line, or more than one via, it stays where you put it.
- **Finished books on the Reading page:** a cover goes to your newest review of that book. A review is any post with a 📚 that links to one book and no other. The first line can say anything except "Currently reading". Those covers have a small page icon. A cover without a post goes to Micro.blog, and has no icon. The shelf is found by its heading, which has to start with "Finished".
- **Links in the menu:** your pages in Micro.blog. Pages you add, rename, reorder or remove there change here by themselves, and so do links to other sites. If Mythos is installed, any other social links set there appear too.
- **Your name in search engines:** the browser titles of the home and About pages include your full name, and a label in the code of `/about/` tells search engines that the page is about you and which Bluesky account is yours. The name comes from your Micro.blog account. Say your full name in the words of the About page too, as Google expects a label to match what readers can see.
- **The sentence or two that search engines and shared links show:** each page's own opening words. The home page uses the ones on your About page, without its headings and captions, so changing About changes both.
- **Colours, sizes and spacing:** near the top of `assets/wiwi/theme.css`. Your Custom CSS still loads after it, so you can also try things there.

## How it decides what type a post is

It looks at each post and takes the first of these that fits:

1. **Its categories.** A category with the same name as a type overrules everything else: `Pictures`, `Books`, `Music`, `Movies & TV` (or `Movies`), `Gaming`, or `Stories` (or `Links`). Capitals don't matter.
2. **Books:** a link to a Micro.blog book, a 📚, or the category `review-books`.
3. **Movies & TV:** a link to TMDB or Letterboxd, a 🍿, a 🎬 or a 📺.
4. **Music:** an Apple Music, Spotify or Bandcamp link or player, or the `musiclinks` shortcode.
5. **Gaming:** a 🎮 or a 🕹, a mention of PS5 (or another PlayStation number), a link to a site ending in `.game`, or a link to Steam, the PlayStation Store, Backloggd or IGDB.
6. **Pictures:** the category `photos`, which Micro.blog can add to photo posts by itself, or a photo or video and no title.
7. **Stories:** everything else, including links. To show a story with photos here, put it in a category called `Stories`.

Code samples are ignored. The rules are in `layouts/partials/wiwi/kind.html`. Each type has a page, such as `/all/gaming/`. The one for Movies & TV is `/all/movies/`, and the one for Stories is `/all/links/`.

## The photo behind the title

It is picked at random from every photo uploaded with Sunlit. It stays the same while someone looks around, in every tab, and changes when they reload the page or come back more than an hour after the last page they opened. New uploads join by themselves. Sunlit photos are recognised by their file names (32 letters and numbers) and size (450x600 or 600x450, taken from Micro.blog's own list if editing a post has removed it), so cropped photos and screenshots are left out.

The colour is the photo's own average. Micro.blog's photo server makes a copy that is one pixel in size, and the page stretches that behind the strip and the icons. Browns are turned towards dusk purple.

## What it does to posts

All of this happens as the page is built. The posts themselves, and your RSS and JSON feeds, stay as they are.

- Adds quotation marks to quotes that have none. Quotes with a list, a heading or a line starting with a dash (often the person's name) are left alone.
- On a phone, the words in a book, film or TV review start beside the cover, then fill the space under it. Quotes use the full width.
- Puts book covers, posters and album covers beside the text.
- Shows older photo collections as galleries.
- Repairs photos saved with an address that only worked on the home page.
- Holds back music players until they are nearly on screen.

## For browsers and screen readers

- On a post without a title, the date is its heading, so people who use a screen reader can jump from post to post. It looks the same.
- Music players have names, and so do the covers on the Reading page.
- Photos and covers keep their place while they load, and the text doesn't move when the font arrives.
- The first picture on a page is fetched ahead of the rest.
- Without scripts, every page still works. The Photos page and year galleries show each photo's description as a link.
- The theme sets no cookies. It keeps three notes in the visitor's own browser: which heading photo they saw, the list to choose from, and whether they have opened the menu.
- A photo's description comes from you. Micro.blog and Sunlit both have a box for it. It is read out to people who can't see the photo.

## What it leaves out, to keep pages small

- **Font Awesome:** the theme draws its own icons.
- **Micro.blog's video player (hls.js):** fetched only when a video is on the page and the browser can't play it alone. That is mainly Firefox.
- **A second copy of GoatCounter:** if it is in both the page head and the Custom Footer, only the first is used.

On 30 December 2026, the home page went from about 592 KB to about 108 KB, before photos.

## If something looks wrong

- **Nothing has changed:** the browser is showing a saved copy. Reload with Ctrl+Shift+R, or Cmd+Shift+R on a Mac.
- **Photos fill in a few at a time on the Photos page and year galleries:** this is deliberate. Micro.blog makes each small copy when someone first asks for it, and slows right down when asked for a lot at once, so the theme asks for six at a time.
- **The photo or colour is slow to appear:** Micro.blog makes each small copy when someone first asks for it, which can take a second or two. After that they are quick.
- **A post has the wrong icon:** give it one of the categories above.

## Maintenance

- `theme.toml` tells Micro.blog that this is a full theme. Without it, Micro.blog thinks any other theme is the only one, and hides that theme's Uninstall button.
- The file names ending in `.en.html.html` are deliberate. They make these templates win over Mythos and Auto Resize Photos, whichever order Micro.blog loads them in. They only work on a blog set to English.
- The gallery styles in `theme.css` replace the ones in Auto Resize Photos. The pop-up is still that plug-in's. The year galleries use it too: a picture joins in by being a link with the class `photo-original`, and gets a line underneath from `data-post` and `data-date`.
- Hugo only makes pages from files, so `year-pages.html` writes the year galleries itself when the Photos page is built. They are not in the sitemap.
- `heading.html` writes the list of heading photos to `/wiwi/heading-photos.json`, which `theme.js` reads.
- Micro.blog blocks scripts and web fonts on the page people get at a wrong address (it sends a `Content-Security-Policy` of `sandbox; default-src 'none'`, seen on 2 January 2027). So `lost.html` takes the finished 404 page, leaves out the scripts, builds in the heading photo, and draws every word as shapes, menu included. The shapes are in `assets/wiwi/letters.json`, made from the font files with fontTools. A word with a character that isn't in there, such as an emoji, stays as ordinary text.
- The video player is one exact version of hls.js. The browser checks it against the fingerprint in `theme.js` and refuses anything else. To update it, change the version and the fingerprint together.
- Things used in more than one place are in one file each, in `layouts/partials/wiwi/`: how a date reads (`date.html`), the via (`via.html`), a wall of pictures (`wall.html`), what counts as a review (`review.html`), the page icon (`mark.html`), and your Bluesky address (`bluesky.html`), and a page in a sentence or two (`about.html`).
- `opengraph.html` is the card Micro.blog draws when someone shares a link to a post without a photo. Mythos has one too, so which one is used isn't certain while both are installed.
- Tested on Hugo 0.91.2 and 0.117 with all 192 posts and about 60 made-up ones, with and without Mythos, in Chrome only. Micro.blog lets you choose either version.
- When testing a change with Hugo on your own computer, leave out `--quiet`. On 0.117 it hides the error when a build fails.
- A new type of post needs three things: a rule in `kind.html`, a page in `content/all/`, and an icon in `theme.css`. To rename a type, change the title of its page.

## Licences

The theme is under the MIT licence. The fonts and icons have their own, in `licences`.
