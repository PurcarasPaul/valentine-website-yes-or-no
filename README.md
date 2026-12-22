# Valentine website: "Will you be my Valentine?", yes or no

A free page to send to your girlfriend, boyfriend or crush. It asks the question with a Yes button and a No button. The No button runs away when somebody tries to press it, and the thread it pulls behind it sews the word **yes**.

![The No button runs off, its thread writes yes, and both names get sewn in one line](demo.gif)

## The quick way, without any code

Open **https://valentine-yes-or-no.pages.dev**, write the two names, and send the link you get. It's free and there's no sign-up. The names are part of the link and aren't stored anywhere.

You can ask:
- Will you be my Valentine?
- Will you be my Valentine again?
- Will you go to dinner with me?

## Your own copy on GitHub Pages

1. Press **Fork** at the top of this page. You need a free GitHub account.
2. In your copy, open `config.js`, press the pencil and write the names:

   ```js
   const CONFIG = {
     to: "Emma",
     from: "Ryan",
     question: "will you be my Valentine?",
   };
   ```

3. Press **Commit changes**.
4. Go to **Settings > Pages**, choose the branch `main` and press **Save**.
5. After a minute or two your page is at `https://YOUR-USERNAME.github.io/valentine-website-yes-or-no/`.

In your own copy the question can be anything you like. A free GitHub account needs the copy to be public, so the names in `config.js` are public too. If you'd rather keep them out of sight, use the link above.

## What happens on the page

- The first try on No sews a **y**, the second an **e**, the third an **s**. Then the button falls off.
- After that there's a small "No, honestly", because it's a real question.
- On Yes, both names are sewn in one single thread. You can save the picture, and one tap writes the answer into a message.
- It works on a phone, a tablet and a computer, with a finger, a mouse or a keyboard.
- Names can have up to 14 Latin letters. Accents are fine (José, Zoë, Søren).

## Files

| File | What it is |
|---|---|
| `config.js` | the names and the question |
| `index.html` | the page |
| `sewn.js` | the thread, the alphabet and the cloth, all drawn in code |
| `font.woff2` | National Park, under the SIL Open Font License |

Nothing to install and nothing to build. To try it on your computer, open `index.html`.

## Licence

Free for personal use: send it, change it, host it. Please don't sell it. The full text is in [LICENSE.md](LICENSE.md) (PolyForm Noncommercial 1.0.0). The font has its own licence in `font-LICENSE.txt`.

## Who made it

We make [a small phone game from a couple's own memories](https://two-names-one-thread.pages.dev/), to order. The thread and the letters here come from it, and you can walk its first steps with your own names for free. The code was written with the help of AI tools.
