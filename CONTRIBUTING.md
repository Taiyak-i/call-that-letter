# Contributing

Everything is in `index.html`. Edit it, open it in a browser and refresh.

Before you open a pull request, run the check (it needs only [Node.js](https://nodejs.org/)):

```
node tests/check.mjs
```

GitHub runs the same check on every push.

## Add a phrase

Find `const PUZZLES` and add your phrase to a category, separated by `|`. To make a new category, add a new line.

- The board has 4 lines of 13 characters, so no word can be longer than 13 letters.
- Use plain letters, digits, spaces and `' & , . ! ? -`.
- Avoid song lyrics, film quotes and other copyrighted lines.

## Add a station

1. Add an entry to the **end** of `const WORLD`. Saved passports refer to stations by position, so don't reorder them.

   ```js
   {name:"Station name",city:"City",land:"Country",at:[longitude,latitude],p:"first phrase|second phrase",
    h:"Two or three sentences of history.",
    f:["Fact one.","Fact two.","Fact three."]}
   ```

2. Add a drawing to the end of `ART`, in the same order. It is a set of SVG shapes on a 176 by 88 canvas, and the helpers at the top of `ART` cover boxes, domes, arches, spires and clocks.
3. Add the station and its source to `SOURCES.md`.
4. Update the station count in the start screen text, the Help window and `README.md`.

Please check facts against a reliable source and write them in your own words.

## Change the wheel

Edit `const WEDGES`. The wheel redraws itself to fit.

## Publish an update

If you add or rename files that the hosted game needs, list them in `sw.js` and raise the number in `CACHE`.
