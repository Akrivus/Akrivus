Polbots is an automated live show that turns internet discussions into conversations between fictional panelists. I build the software that prepares the discussion, runs the show, and generates episode recaps.

## The problem

A live show needs to keep moving while background work manages the software that runs it. I traced a freeze in the show to pull request management running on the main thread.

## The decision

I moved pull request management off the main thread so that GitHub work could proceed independently of the live show. I also added episode recaps so viewers could catch up after a discussion had aired.

## Outcome

The show could keep running while pull request work happened in the background, and it generated episodes with recaps. I kept editorial review in the loop for choosing topics.

[Visit the Polbots community](https://www.reddit.com/r/polbots/)
