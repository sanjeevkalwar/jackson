# cards-article

Custom **cards** block. Purpose: Grid of article teaser cards: image on top, then a content-type tag, publish date, linked title and summary. The whole card is clickable through the title link.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: One row per card. Cell 1: image. Cell 2: richtext with optional tag paragraph (e.g. "Article"), optional date paragraph, a linked heading and a summary paragraph.

## Supported variations

| Variation | Option class |
| --- | --- |
| Image Magenta Shadow | `image-magenta-shadow` |

## Universal Editor fields

- Content fields derived from the block's decorate contract.
- `classes` select for options: Image Magenta Shadow.
