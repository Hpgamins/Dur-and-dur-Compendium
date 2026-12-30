---
title: "Forum:API changes. no \"extracts\" prop for \"query\" action?"
category: Miscellaneous
source_url: "https://forgottenrealms.fandom.com/wiki/Forum:API_changes._no_"extracts"_prop_for_"query"_action?"
attribution: "Forgotten Realms Wiki (forgottenrealms.fandom.com), CC BY-SA 3.0"
tags:
  - forgotten-realms
  - miscellaneous
---
# Forum:API changes. no "extracts" prop for "query" action?

So I made I little bot for my little d&d server that on command /today would query this wiki for a random "On this Day" fact and link to the page if one wanted to know more. It was neat. But today I noticed it stopped working and it looks like the "extracts" prop of the query action is no longer available. Some changes were made to the API. Any alternatives i can use?
This is the query I used before.

const urlQuery = `https://forgottenrealms.fandom.com/api.php?action=query&format=json&prop=extracts&titles=${title}&explaintext=1&formatversion=2`;

. **Empi3 - FreeSouls** . 15:10, 16 May 2022 (UTC)
