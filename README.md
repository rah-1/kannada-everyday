# Kannada, Every Day

An original illustrated beginner book for conversational Kannada in Roman letters. Nine chapters contain 27 focused grammar lessons, dialogues, sentence breakdowns, revealable exercises, and a searchable verb index with consistent reference coverage.

[Read the book](https://rah-1.github.io/kannada-everyday/)

## Editing

The published reader lives in `dist/`. Edit `build_book.py` and run `python build_book.py` to regenerate `dist/book.js`. The reader, styles, and HTML can be edited directly. Cover and chapter artwork lives in `dist/assets/`.

Run locally with `python -m http.server 8000 --directory dist`.

Pushes to `main` publish through GitHub Actions. Lesson completion and reading position are stored on the reader’s own device, separately from the Malayalam book.

## Language and illustrations

The pronunciation guide documents this edition’s readable spelling, including dental th/dh versus retroflex t/d and the remaining n/l ambiguities. Names retain their normal spellings. The language is a first edition awaiting native-speaker editorial review. Dialogues are original. Original generated illustrations match the Malayalam edition’s sparse cartoon style, with distinct characters interacting in scenes.

The index covers a common beginner reference set, with explicit person and usage labels. Nonpast forms cover routines and future plans. Links point to actual examples in dialogues or exercises. Forms without a book example remain visible without a link.

## Lesson help

Meaning, Grammar, and More examples work immediately in the study tab, with passage context. Freeform AI conversations require a separately configured `/api/tutor` backend. GitHub Pages serves static files and does not provide that backend. No API key belongs in this repository.

## References

- [Kannaḍa Kalike — spoken and written styles](https://kannadakalike.org/grammar/the-written-and-spoken-styles)
- [KPTCL-hosted spoken Kannada teaching material](https://kptcl.karnataka.gov.in/storage/pdf-files/KAN-DEP-EXM-STDY-MTLS/Spk_kan%20(4).pdf)
- [A Manual of Modern Kannada](https://hasp.ub.uni-heidelberg.de/catalog/view/736/1242/90904)

See the book’s language references for further context. Listening links lead to public human teaching videos; recordings are not rehosted.
