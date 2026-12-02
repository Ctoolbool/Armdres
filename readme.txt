ARM-DRE'S HANDYMAN SERVICES — WEBSITE

Static site (no build step).
- index.html     Home
- services.html  Services
- about.html     About
- contact.html   Contact + "estimate" form (Netlify Forms)
- thanks.html    Shown after the form is submitted
- style.css / script.js / images/logo.jpg / images/icons.svg (service icons)
- sitemap.xml / robots.txt (search engines)

Form submissions appear in the Netlify dashboard under Forms. Set up email
notifications there to forward them to ays23.com@gmail.com.
The $75 is an on-site estimate fee, not an online charge.

ADDING BEFORE/AFTER PHOTOS
1. Put photos in images/work/ (e.g. job1-before.jpg, job1-after.jpg).
2. In index.html find the "BEFORE/AFTER GALLERY" section (id="work"),
   remove the word  hidden  from its <section> tag, and copy the <figure>
   block once per job, updating the image names and caption.

PAGES ADDED
- faq.html       FAQ (24 questions, grouped by topic)
- gallery.html   Gallery. Currently 1 example photo (images/gallery/). To add
                 real job photos, put them in images/gallery/ and copy the
                 <figure class="feature"> block.
- bronx.html, manhattan.html, brooklyn.html, queens.html, staten-island.html,
  long-island.html   One page per service area (photos in images/areas/).
  The "Areas" drop-down in the menu links to these.
Area and gallery photos are AI-generated examples; swap in real photos any time
by replacing the files with the same names.
