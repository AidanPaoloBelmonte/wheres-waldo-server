# Where's Waldo (Server)
This is a Where's Waldo full web stack implementation. This repository houses the server made using Express JS.

Cleint-side: [READY](https://github.com/AidanPaoloBelmonte/wheres-waldo-client)

## Features
- Express JS controlled route
- CORS handling
- Prisma JS database
- Active Session Tracking
- Data Validation

## Layout
```
|- /
  |- /play
  |- /leaderboard
  |- /register
```

## Schemas
```
Image
  id
  name
  url
  characters[]
  marks[]
  scores[]

Mark
  id
  character
  positionX
  positionY
  rangeX
  rangeY
  image

Character
  id
  name
  marks[]
  images[]

Score
  id
  name
  time
  image
```
