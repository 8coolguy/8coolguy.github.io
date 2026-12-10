---
title: Advent of Code 2025, but everyday is in a new language.
year: 2026
tags:
  - advent-of-code
  - algorithms
  - programming
link: https://8coolguy.github.io/blog/advent-of-code-2025
date: 2026-12-09
excerpt: Programming is hard. How about I make it harder and try a new language every day?
coverImage: https://imgur.com/AJ6AoGq.png
---
# Advent of Code 2025, but everyday is in a new language.

In December 2025, I decided to try doing all of the Advent of Code problems in a new programming language for each day. It took a long time to do it, but finally before the 2026 release I completed all problems. This task took me on a journey exploring different paradigms and syntaxes. It was difficult at times, but I am proud of finishing. As I continued this challenge, coding has basically been automated to a large extent and some senior developers don't even read code anymore. Despite that fact, let's dive into the weeds and understand the nuances of the different languages I chose for this challenge. What languages are worth pursuing in the AI era and what should be left in the past?
## Day 1: Python
Python is a great language for every day use and scripting. This problem did not require much, but I did have to quickly create a lock structure. The lack of types may sometime get confusing, but the speed and clarity makes it very easy to focus on the puzzle. Now days types python is the standard, but the ability to crank out code is something I value a lot especially for puzzles like this.
## Day 2: C++
C++ is another standard language in the industry. Modern C++ has a lot of new features, but for simple problems the language fairly is easy to use. Most things can be allocated on the stack. I had to use the data type long long because I overflowed result variable, but no major issues here.
## Day 3: Java
The language that really surprised me over the last year is Java. It is so easy, like too easy. I know there are some crazy OOP things you can do, but it feels so safe. No memory management. You will never have implement crazy new data structures because the standard library is so well maintained. It's hard to go wrong with Java. I understand why big companies use it. I one shotted this problem by the way.
## Day 4: C\#
Just like Java, but not really. The 2d array syntax is weird. A small taste of Microsoft evil. 
## Day 5: Odin
Odin is a fun C alternative languages that has many C bindings which lets you use existing libraries to develop with more modern Go like syntax. Odinlang feels very DIY where the creator Ginger Bill feels that package mangers are evil. You are encouraged to read, maintain the libraries manually. For this reason, I implemented a Min-Heap data structures from scratch for i64 only because I was not aware if there were templates like C++ available.
## Day 6: Javascript
Eww. I treated this as a functional programming language and wrote horrific code.
## Day 7: Haskell
I had to learn this language from scratch and learned a lot about functional programming, first class types, and avoiding side effects. Side effects are when functions attempt to do many things at once. It is best you only attempt one thing at a time. Writing and reading are considered side effects. On this day, I made sure to that the whole data structure could be passed in to a function get a result. The structure would get parsed, and passed in more functions, but the structure was never modified at any point. This is called Whole-Meal programming where you look at problems as a whole. Even if it is torture everyone should try to write some Haskell. 
## Day 8: Typescript
This day I cheated a little by choosing a language so similar to Javascript. I had to implement a Disjoint class to solve it. Personally, I don't feel like there is much difference between Javascript and Typescript. I know the in the web development space it is useful to have strict types to make sure the APIs you are retrieving from are what you expect.
## Day 9: Go
I really enjoyed this language. It is similar to Odin in terms of syntax, but the lack of memory management made everything feel so easy. Concurrency, seems very easy with the Go routines. I will never try a web development project in Python again because of how good Go felt with.
## Day 10: C
I love C. From countless hours in school to the random hobby projects, I will go to war for the C programming language. I was rusty. I was trying to do sizeof(n) to allocate an int array which is very wrong and could lead to undefined behavior. I implemented very simple queues and sets to solve this problem with some very questionable text parsing, but it was a blast. This problem required you to do Guassian elimination to solve. I was not mentally ready and hadn't done linear algebra in 5 years, so I asked AI to write that piece of code for me. I could do the problem by hand, but all the edge cases in gaussian elimination made it very difficult and I gave up a little.
## Day 11: x86
This problem was mostly written in C, but I used x86 for the first part. I completed it in C without any help. It required a simple dfs. I wrote it in x86 afterwards to test myself. I almost got it to work, but I had some key knowledge gaps of x86 that I was not going to get myself. I had to push R12-R15 to the stack because they are used by the callee saved registers(???). I had to sign extend the parameters to properly use some of the op codes. I hadn't done this sort of branching logic since my compilers class. It was really fun and I hope others give it a try. x86 and general assembly are never going away even with AI. They are the foundation of the processor industry. 
## Day 12: Rust
I wore extra long socks and cat ears for this problem. I like Rust, but don't love Rust. It has a lot of extra features that you have to think about as a first time user. You have to decide when your variables should be mutable. You have to unpack results with weird syntax. You have to constantly handle error while parsing. Don't get me started with ownership principles that I barely understand. I can understand why this language improves memory safety, but it seems a pain to deal with as a beginner.
## Conclusion
That was it. My tier list of all the languages are below in the context of this challenge. I will most likely never try to learn, so many languages like this. I wish to pursue mastery in the future. This was fun. I know people do much harder challenges with advent of code. This spiced it up, but maybe too much. I think a good challenge would be to do AOC in a new language. As the days go by, you naturally get better, but the problems get harder. The difficulty is constant throughout the challenge. In 2026, I plan to do all the problems in C++, Python, or Odinlang. Come tune in at [twitch.tv/eightcoolguy](https://twitch.tv/eightcoolguy) to see me struggle.
![Imgur](https://imgur.com/AJ6AoGq.png)