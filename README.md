# Eras of Life

A 2D, text-based life story game. You pick your name, the era you are born in, and how much money your family has. Everything else (where you are born, your looks, your family) is a surprise. Then you live a whole life, from baby to old age, one season or year at a time, making choices along the way.

Eras: Ancient, Medieval, 1800s, 1950s, Modern, Future, or Random.

Along the way there is school and recess, friends and rivals, crushes, jobs, marriage and kids, letters, fame, crime, travel, and for some lucky (or unlucky) people, magic and hidden species.

## How to play

Download `index.html` and open it in any web browser (double-click it). That's it. No install needed. Your game saves in the browser.

## How the game is made

The game is split into parts in the `src/` folder. `build.sh` glues them together into `index.html`:

```
bash build.sh
```

(It needs [Node.js](https://nodejs.org) to check the code for mistakes before building.)

- `src/` – the parts of the game (story events, school, teen and adult life, magic, the Future era, and more)
- `names.md` – the lists of names the game picks from, by place
- `test/botr.js` – a robot that plays random lives to find bugs
