# Bark 2 None

A three-page site in plain HTML, CSS and JavaScript. There is no build step.

## Run it locally

Open the folder in VS Code, install the recommended **Live Server** extension, then right-click
`index.html` and choose **Open with Live Server**. Opening the file directly will not load the photos,
because browsers block reading `images.json` that way.

## Add a photo

1. Resize it to about 1600px wide and put it in `images/`.
2. Add an entry to `data/images.json`:

| Field | Meaning |
| --- | --- |
| `file` | File name inside `images/` |
| `title` | Shown under the photo |
| `description` | Shown in the larger view |
| `category` | `work` (Our work page) or `machine` (The shop page) |
| `featured` | `true` puts a `work` photo in the home page slideshow |

## Logo

`images/B2N-logo-final.svg` is the original outline file. `images/logo-light.svg` is a filled, cropped copy
of it for dark backgrounds, and is the one the site uses.

## Still to replace

Star Wars text, contact details, Etsy link, YouTube video ID, and the placeholder images.
