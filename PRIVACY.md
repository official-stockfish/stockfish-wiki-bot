# Privacy Policy

_Last updated: 2026-12-06_

This policy covers the Stockfish Wiki Bot ("the bot"), an open-source Discord bot
made for the Stockfish community Discord server.
Source code: <https://github.com/Disservin/stockfish-wiki-bot>

## What data the bot accesses

- **Message content.** When a message is posted in a channel the bot can see, the
  bot checks its text for chess notation (FEN positions or PGN move lists). The
  "chessify" context-menu command does the same check on the message you pick.
- **Slash command input.** The bot reads the options you pass to its commands
  (`/wiki`, `/fen`, `/github`, `/dev-builds`) so it can answer them.

## How the data is used

The bot uses this data only to write its reply: formatted chess notation, links to
analyze a position, wiki links, commit links or release information.

## Storage

The bot does **not** store, log or keep any message content, user data or command
input. Each message is processed in memory when it arrives and dropped right after.
The bot has no database.

## Sharing with third parties

The bot does not sell or share your data. It may send two things to outside
services:

- A chess position (FEN) found in a message is placed in links to
  [Lichess](https://lichess.org) and
  [ChessDB](https://chessdb-explorer.static.hf.space), and in a board image link
  that Lichess hosts. Discord may fetch that image to show a preview.
- `/dev-builds` asks the GitHub API for Stockfish release information. It sends no
  user data.

## Machine learning

Data the bot handles is never used to train machine learning or AI models.

## Contact

For questions or removal requests, open an issue at
<https://github.com/Disservin/stockfish-wiki-bot/issues>.
