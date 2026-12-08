# contact-us

Custom **custom** block. Purpose: contact page: email form beside call/mail/fax contact details; dark variants are a single "I am a" radio selector bar.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: single-cell rows: form intro, contact details (rich text with headings and tables), submit label, optional reset label (not in UE model); then one row per form field: label | kind | choices | help text.

## Supported variations

| Variation | Option class |
| --- | --- |
| Dark | `dark` |
| Dark Red | `dark-red` |

## Universal Editor fields

- Content fields derived from the block's decorate contract.
- `classes` select for options: Dark, Dark Red.
