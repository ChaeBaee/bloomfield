# Bloomfield

An interactive neural network playground with backpropagation in plain JavaScript.

[Open Bloomfield](https://chaebaee.github.io/bloomfield/) · [Test runs](https://github.com/ChaeBaee/bloomfield/actions)

What happens when a plum point lands in the middle of a mint island? Add one, start training and watch the field around it. A single example can bend the boundary.

![Bloomfield in the browser](preview.png)

## Try an experiment

The first view shows 60 epochs on Island. Choose Crossroads and train until the diagonal regions separate. Reset keeps the points and restores the initial weights. Repeat with a smaller learning rate to compare convergence. Blank clears the field so you can draw both classes yourself.

## How the colors work

Each point supplies two normalized coordinates and a binary label. Twelve tanh units feed a sigmoid output. The background samples that probability every six pixels. Point shape and color show the original label.

Each epoch shuffles the examples with a seeded generator. The model updates the weights after each example using the binary cross-entropy gradient. The hidden gradient uses the outgoing weight before its update. A fixed seed makes resets and regression tests repeatable.

Accuracy uses a 0.5 threshold on the **training points**. A perfect score says nothing about unseen examples. The field helps spot strange predictions between samples. Training runs on the main thread, so this is meant for small hand-drawn datasets.

## Run locally

With Node.js 22 or newer, run these commands from the repository root.

```sh
npm test
npx --yes serve .
```

Open the local URL printed by the server. The app uses native JavaScript modules and has no runtime dependencies. Changes stay in the current tab and disappear on refresh.

The math and tests live in `engine.js` and `engine.test.js`. Start with `app.js` for browser controls and canvas updates.

Inspired by [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x).