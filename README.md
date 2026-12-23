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

## Tree to finished piece

The four pictures on the home page are `images/step-1-tree.svg` to `step-4-finished.svg`. To use real photos,
add them to `images/` and change the file names in the `process` section of `index.html`.

## Logo

`images/B2N-logo-final.svg` is the original outline file. `images/logo-light.svg` and
`images/logo-dark.svg` are filled, cropped copies for dark and light backgrounds.

## Background photo

`images/tree-rings.jpg` is cropped from a US Forest Service photo,
[A fallen log end on the Whits Lake Trail](https://commons.wikimedia.org/wiki/File:A_fallen_log_end_on_the_Whits_Lake_Trail_on_the_Hebgen_Lake_Ranger_District_of_the_Custer_Gallatin_National_Forest_in_Montana_(53057644018).jpg)
(public domain).

## Still to replace

Star Wars text, contact details, Etsy link, YouTube video ID, and the placeholder images.
