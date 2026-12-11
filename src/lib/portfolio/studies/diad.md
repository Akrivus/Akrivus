DIAD is a browser-based multiplayer strategy game. I build the game and its simulation, including movement, combat, and an economy based on grain and trade.

## The problem

In a large shared world, roads and waterways should change how players plan. If each unit carries the same amount, the map matters for travel time but has much less effect on trade.

## The decision

I gave caravans and boats different roles. Caravans carry small loads overland, while boats move grain in bulk. A large shipment then depends on access to navigable water, and inland destinations still need an overland leg. The model uses a small set of rules to make geography matter to the player.

## How I evaluate it

I use a multiplayer arena benchmark to check simulation performance alongside playtesting. The benchmark exercises shared game state. Playtesting answers a different question: whether the trade routes and choices feel worthwhile to the player.

[Visit DIAD](https://diad.io/)
