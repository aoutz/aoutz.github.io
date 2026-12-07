# Images

Drop files here; no content file needs editing. `<id>` is the name of the YAML file in `src/content/` without `.yaml`.

```text
projects/<project-id>/cover.jpg          image in lists and on the homepage
projects/<project-id>/background.jpg     large image at the top of the project page
projects/<project-id>/gallery/*.jpg      gallery, in file-name order
experiences/<experience-id>/cover.jpg
experiences/<experience-id>/gallery/*.jpg
companies/<experience-id>.svg|png        official organisation logo
personal/<activity-id>/*.jpg             About page (theatre, assalam, paires, ingenieurs-du-monde)
profile/portrait.jpg                     homepage portrait
```

File names become image descriptions: `02-welding-the-frame.jpg` → "Welding the frame" (the number only sets the order).

Then run `npm run media:strip` to remove camera and GPS metadata, and `npm run dev` to check the result.
Full instructions: CONTENT_GUIDE.md → "Drop-in media".
