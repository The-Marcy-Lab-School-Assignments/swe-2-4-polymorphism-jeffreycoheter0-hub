# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1
This code demonstrates **polymorphism** because you are able to **callback** the constructor/methods and modify them by adding onto it. This points me to the second question, with the `classes` inheriting the `Shape` class, you can just callback the method and modify it, but not mutating the originals class **Shape** `getArea()` method. 

---

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing media: ${this.title}`; 
  }
}

class Song extends Media{
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪${super.play()} by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️${super.play()} hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  if (Song) {
    console.log(item.play());
  } else if (Podcast) {
    console.log(item.play());
  } else {
    console.log(item.play());
  }
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2
1. When rewriting the `Song` and `Podcast` classes, I would implement the `extends` property and use `super()` appropriately. Instead of manually adding methods like `playSong(), playPodcast()`, I would instead do `super.play()`. This shortens the code and also makes it easier to read.

2. After rewriting the `playlist.forEach()` loop, **polymorphism** simplies the code by not having the need to write `instance of`. Therefore, making the code a lot more readable. 

3. If I wanted to add a new `Video` class, it would be a hassle to write the class with the original code. You would have to manually rewrite the **contructor** and the method **play()**. With the improved version I can invoke the **play()** method with **super**, only adding on to it by what makes sense for a Video class.