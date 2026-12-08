# integration-filter

Custom **custom** block. Purpose: checkbox filter bar with a Deselect all toggle and one colour-coded checkbox per integration type with a count.

## Authoring (Document Authoring)

Model: `collection`

Repeating rows — one row per item. Each item: first row: toggle label (e.g. Deselect all); then one row per integration type: [label] [optional count].

## Supported variations

| Variation | Option class |
| --- | --- |
| Light Blue Orange Magenta | `light-blue-orange-magenta` |

## Universal Editor fields

- Content fields derived from the block's decorate contract.
- `classes` select for options: Light Blue Orange Magenta.
- A separate `-item` model defines one repeated item.
