"use strict";
const breakdowns = {
  "identity": [
    [
      "naanu",
      "I"
    ],
    [
      "Rahul",
      "the identity"
    ]
  ],
  "identity-question": [
    [
      "niinu",
      "you, familiar"
    ],
    [
      "Kirti",
      "the proposed identity"
    ],
    [
      "aa?",
      "question ending"
    ]
  ],
  "identity-negative": [
    [
      "idhu",
      "this"
    ],
    [
      "nanna bag",
      "my bag"
    ],
    [
      "alla",
      "is not"
    ]
  ],
  "where": [
    [
      "amma",
      "mum"
    ],
    [
      "elli",
      "where"
    ],
    [
      "idhdhaare?",
      "is, respectful"
    ]
  ],
  "presence": [
    [
      "illi",
      "here"
    ],
    [
      "niiru",
      "water"
    ],
    [
      "idhe",
      "is present"
    ]
  ],
  "availability": [
    [
      "illi",
      "here"
    ],
    [
      "niiru",
      "water"
    ],
    [
      "idheyaa?",
      "is there?"
    ]
  ],
  "want": [
    [
      "nanage",
      "to me"
    ],
    [
      "chahaa",
      "tea"
    ],
    [
      "beeku",
      "is wanted"
    ]
  ],
  "want-question": [
    [
      "nimage",
      "to you, respectful"
    ],
    [
      "chahaa",
      "tea"
    ],
    [
      "beekaa?",
      "wanted?"
    ]
  ],
  "decline": [
    [
      "nanage",
      "to me"
    ],
    [
      "kaafi",
      "coffee"
    ],
    [
      "beeda",
      "not wanted"
    ]
  ],
  "nonpast": [
    [
      "naanu",
      "I"
    ],
    [
      "dhinaa",
      "every day"
    ],
    [
      "kelasa maadthiini",
      "work"
    ]
  ],
  "person-endings": [
    [
      "Rahul",
      "the person"
    ],
    [
      "kelasa",
      "work"
    ],
    [
      "maadthaane",
      "does, familiar male"
    ]
  ],
  "also": [
    [
      "naanu",
      "I"
    ],
    [
      "kuudaa",
      "too"
    ],
    [
      "barthiini",
      "will come"
    ]
  ],
  "past": [
    [
      "naanu",
      "I"
    ],
    [
      "ninne",
      "yesterday"
    ],
    [
      "bandhe",
      "came"
    ]
  ],
  "past-question": [
    [
      "niinu",
      "you, familiar"
    ],
    [
      "ninne",
      "yesterday"
    ],
    [
      "bandheyaa?",
      "did you come?"
    ]
  ],
  "past-negative": [
    [
      "naanu",
      "I"
    ],
    [
      "ninne",
      "yesterday"
    ],
    [
      "baralilla",
      "did not come"
    ]
  ],
  "future": [
    [
      "naanu",
      "I"
    ],
    [
      "naale",
      "tomorrow"
    ],
    [
      "barthiini",
      "will come"
    ]
  ],
  "suggestion": [
    [
      "naale",
      "tomorrow"
    ],
    [
      "sigoona",
      "let’s meet"
    ]
  ],
  "when": [
    [
      "Manas",
      "the person"
    ],
    [
      "yaavaaga",
      "when"
    ],
    [
      "barthaane?",
      "will come"
    ]
  ],
  "request": [
    [
      "swalpa",
      "a little"
    ],
    [
      "niiru",
      "water"
    ],
    [
      "kodi",
      "give, polite"
    ]
  ],
  "offer": [
    [
      "naanu",
      "I"
    ],
    [
      "chahaa",
      "tea"
    ],
    [
      "maadalaa?",
      "shall I make?"
    ]
  ],
  "ability": [
    [
      "nanage",
      "for me"
    ],
    [
      "barakke",
      "to come"
    ],
    [
      "aagutthe",
      "is possible"
    ]
  ],
  "like": [
    [
      "nanage",
      "to me"
    ],
    [
      "chahaa",
      "tea"
    ],
    [
      "ishta",
      "liked"
    ]
  ],
  "but": [
    [
      "chahaa idhe",
      "there is tea"
    ],
    [
      "aadhare",
      "but"
    ],
    [
      "kaafi illa",
      "there is no coffee"
    ]
  ],
  "if": [
    [
      "male",
      "rain"
    ],
    [
      "bandhare",
      "if it comes"
    ],
    [
      "manege hoogoona",
      "let’s go home"
    ]
  ],
  "ongoing": [
    [
      "naanu",
      "I"
    ],
    [
      "chahaa",
      "tea"
    ],
    [
      "maadtha",
      "doing / making"
    ],
    [
      "idhdhiini",
      "am"
    ]
  ],
  "more-past": [
    [
      "naanu",
      "I"
    ],
    [
      "niiru",
      "water"
    ],
    [
      "kudidhe",
      "drank"
    ]
  ],
  "need-and-dont": [
    [
      "naale",
      "tomorrow"
    ],
    [
      "beega",
      "early"
    ],
    [
      "barabeeku",
      "need to come"
    ]
  ]
};
const book = [
  {
    "id": "at-the-gate",
    "title": "At the gate",
    "scene": "gate",
    "alt": "Family members greeting one another.",
    "intro": "Kirti arrives at Rahul’s family home. Mihir opens the door and Rahul introduces her.",
    "dialogue": [
      [
        "Mihir",
        "niinu Kirti aa?",
        "Are you Kirti?"
      ],
      [
        "Kirti",
        "haudhu. naanu Kirti.",
        "Yes. I’m Kirti."
      ],
      [
        "Rahul",
        "idhu nanna thamma Mihir.",
        "This is my younger brother Mihir."
      ],
      [
        "Mihir",
        "idhu ninna bag aa?",
        "Is this your bag?"
      ],
      [
        "Kirti",
        "alla. adhu Rahul bag.",
        "No. That’s Rahul’s bag."
      ]
    ],
    "words": [
      [
        "idhu / adhu",
        "this / that"
      ],
      [
        "haudhu / alla",
        "yes / no (identity)"
      ],
      [
        "nanna / ninna",
        "my / your (familiar)"
      ],
      [
        "anna / thamma",
        "older brother / younger brother"
      ]
    ],
    "lessons": [
      {
        "id": "identity",
        "title": "Say who or what something is",
        "pattern": "person or thing + identity",
        "explain": "Kannada can identify someone without a separate word for “is.” Put the identity after the person or thing. nanna means “my.”",
        "note": "Names retain their usual spelling throughout. idhu is “this”; ee means “this” before a noun, as in ee bag.",
        "examples": [
          [
            "naanu Rahul.",
            "I’m Rahul."
          ],
          [
            "idhu nanna bag.",
            "This is my bag."
          ],
          [
            "Mihir nanna thamma.",
            "Mihir is my younger brother."
          ]
        ],
        "drills": [
          [
            "Say “This is my bag.”",
            "idhu nanna bag."
          ],
          [
            "Say “Mihir is my younger brother.”",
            "Mihir nanna thamma."
          ]
        ]
      },
      {
        "id": "identity-question",
        "title": "Check a guess",
        "pattern": "identity + aa?",
        "explain": "Use a long aa sound to check an identity. With names and borrowed nouns we show aa separately so that the name stays readable.",
        "note": "haudhu confirms the guess. Kannada also joins this question ending to words, as in beeku → beekaa.",
        "examples": [
          [
            "niinu Kirti aa?",
            "Are you Kirti?"
          ],
          [
            "idhu ninna bag aa?",
            "Is this your bag?"
          ],
          [
            "adhu nanna bag aa?",
            "Is that my bag?"
          ]
        ],
        "drills": [
          [
            "Say “Is this your bag?”",
            "idhu ninna bag aa?"
          ],
          [
            "Say “Is that my bag?”",
            "adhu nanna bag aa?"
          ]
        ]
      },
      {
        "id": "identity-negative",
        "title": "Correct an identification",
        "pattern": "identity + alla",
        "explain": "Use alla after the identity you want to reject. You can answer with alla alone, then explain.",
        "note": "alla rejects an identity. illa means something is absent. You will meet illa in Chapter 2.",
        "examples": [
          [
            "idhu nanna bag alla.",
            "This isn’t my bag."
          ],
          [
            "adhu ninna bag alla.",
            "That isn’t your bag."
          ],
          [
            "Mihir nanna anna alla.",
            "Mihir isn’t my older brother."
          ]
        ],
        "drills": [
          [
            "Say “That isn’t your bag.”",
            "adhu ninna bag alla."
          ],
          [
            "Say “Mihir isn’t my older brother.”",
            "Mihir nanna anna alla."
          ]
        ]
      }
    ]
  },
  {
    "id": "where-is-everyone",
    "title": "Where is everyone?",
    "scene": "gate",
    "alt": "Family members greeting one another.",
    "intro": "Mamatha and Bharath are getting ready for a family visit. Rahul looks for his parents and the house key.",
    "dialogue": [
      [
        "Rahul",
        "amma elli idhdhaare?",
        "Where’s Mum?"
      ],
      [
        "Bharath",
        "amma maneyalli idhdhaare.",
        "Mum is at home."
      ],
      [
        "Rahul",
        "illi niiru idheyaa?",
        "Is there water here?"
      ],
      [
        "Bharath",
        "idhe. chaavi illi idhe.",
        "There is. The key is here."
      ],
      [
        "Mihir",
        "nanna bag illi illa.",
        "My bag isn’t here."
      ]
    ],
    "words": [
      [
        "amma / appa",
        "mum / dad"
      ],
      [
        "illi / alli / elli",
        "here / there / where"
      ],
      [
        "maneyalli",
        "at home"
      ],
      [
        "chaavi",
        "key"
      ]
    ],
    "lessons": [
      {
        "id": "where",
        "title": "Ask where someone is",
        "pattern": "person + elli + being form?",
        "explain": "elli asks “where.” Use idhdhaare for elders and respectfully mentioned adults. Use idhdhaane for a familiar male and idhdhaale for a familiar female.",
        "note": "Respectful avaru can refer to one person. idhe is for a thing. It does not replace every person’s “is.”",
        "examples": [
          [
            "amma elli idhdhaare?",
            "Where’s Mum?"
          ],
          [
            "Mihir elli idhdhaane?",
            "Where’s Mihir?"
          ],
          [
            "Kirti elli idhdhaale?",
            "Where’s Kirti?"
          ]
        ],
        "drills": [
          [
            "Say “Where’s Mihir?”",
            "Mihir elli idhdhaane?"
          ],
          [
            "Say “Where’s Kirti?”",
            "Kirti elli idhdhaale?"
          ]
        ]
      },
      {
        "id": "presence",
        "title": "Say what is there",
        "pattern": "thing + idhe / person + idhdhaare",
        "explain": "idhe says a thing is present. For a person, choose the appropriate form of iru, “be.” maneyalli means “at home.”",
        "note": "We keep the relaxed spoken idhdhaare. In faster speech you may hear maneyalli shortened to maneeli.",
        "examples": [
          [
            "illi niiru idhe.",
            "There’s water here."
          ],
          [
            "amma maneyalli idhdhaare.",
            "Mum is at home."
          ],
          [
            "chaavi illi idhe.",
            "The key is here."
          ]
        ],
        "drills": [
          [
            "Say “Mum is at home.”",
            "amma maneyalli idhdhaare."
          ],
          [
            "Say “The key is here.”",
            "chaavi illi idhe."
          ]
        ]
      },
      {
        "id": "availability",
        "title": "Ask what is available",
        "pattern": "thing + idheyaa? → idhe / illa",
        "explain": "Turn idhe into idheyaa to ask about presence. Answer idhe for “there is” and illa for “there isn’t.”",
        "note": "For an elder, idhdhaaraa? asks “Are they there?” Compare the identity question in Chapter 1.",
        "examples": [
          [
            "illi niiru idheyaa?",
            "Is there water here?"
          ],
          [
            "illi kaafi illa.",
            "There’s no coffee here."
          ],
          [
            "appa maneyalli idhdhaaraa?",
            "Is Dad at home?"
          ]
        ],
        "drills": [
          [
            "Say “There’s no coffee here.”",
            "illi kaafi illa."
          ],
          [
            "Say “Is Dad at home?”",
            "appa maneyalli idhdhaaraa?"
          ]
        ]
      }
    ]
  },
  {
    "id": "tea-for-the-family",
    "title": "Tea for the family",
    "scene": "tea",
    "alt": "A family tea break.",
    "intro": "Meera, Mamatha’s older sister, arrives with her husband Prashanth and their daughters Riya and Aria. Mamatha offers drinks.",
    "dialogue": [
      [
        "Mamatha",
        "akka, nimage chahaa beekaa?",
        "Older sister, would you like tea?"
      ],
      [
        "Meera",
        "haudhu. nanage chahaa beeku.",
        "Yes. I’d like tea."
      ],
      [
        "Prashanth",
        "nanage kaafi beeku.",
        "I’d like coffee."
      ],
      [
        "Aria",
        "nanage kaafi beeda. niiru saaku.",
        "I don’t want coffee. Water is enough."
      ],
      [
        "Riya",
        "nanage kuudaa chahaa beeku.",
        "I’d like tea too."
      ]
    ],
    "words": [
      [
        "akka",
        "older sister"
      ],
      [
        "chahaa / kaafi",
        "tea / coffee"
      ],
      [
        "nanage / nimage",
        "to me / to you (respectful)"
      ],
      [
        "saaku",
        "enough"
      ]
    ],
    "lessons": [
      {
        "id": "want",
        "title": "Say what you want",
        "pattern": "nanage + thing + beeku",
        "explain": "Use nanage, “to me,” with beeku. This says something is wanted or needed. With a drink, it is a useful way to order or accept an offer.",
        "note": "Use ninage for a close friend and nimage for respectful “to you.” naanu and nanage have different jobs.",
        "examples": [
          [
            "nanage chahaa beeku.",
            "I want tea."
          ],
          [
            "nanage niiru beeku.",
            "I need water."
          ],
          [
            "nimage kaafi beeku.",
            "You want coffee."
          ]
        ],
        "drills": [
          [
            "Say “I need water.”",
            "nanage niiru beeku."
          ],
          [
            "Say “You want coffee.”",
            "nimage kaafi beeku."
          ]
        ]
      },
      {
        "id": "want-question",
        "title": "Offer someone something",
        "pattern": "nimage + thing + beekaa?",
        "explain": "beekaa is the question form of beeku. Include nimage with an elder or guest, or leave the person out when it is obvious.",
        "note": "ninage chahaa beekaa? works with a close friend. Kannada does not require an English-style “do” in this question.",
        "examples": [
          [
            "nimage chahaa beekaa?",
            "Would you like tea?"
          ],
          [
            "ninage niiru beekaa?",
            "Do you want water?"
          ],
          [
            "kaafi beekaa?",
            "Would you like coffee?"
          ]
        ],
        "drills": [
          [
            "Say “Do you want water?”",
            "ninage niiru beekaa?"
          ],
          [
            "Say “Would you like coffee?”",
            "kaafi beekaa?"
          ]
        ]
      },
      {
        "id": "decline",
        "title": "Decline and say what will do",
        "pattern": "thing + beeda / thing + saaku",
        "explain": "beeda means “not wanted.” saaku means “enough,” so niiru saaku says water will do.",
        "note": "Keep beeda and beeku distinct. After an action stem, beeda becomes a request not to do it, covered later.",
        "examples": [
          [
            "nanage kaafi beeda.",
            "I don’t want coffee."
          ],
          [
            "niiru saaku.",
            "Water is enough."
          ],
          [
            "chahaa beeda. kaafi beeku.",
            "I don’t want tea. I want coffee."
          ]
        ],
        "drills": [
          [
            "Say “Water is enough.”",
            "niiru saaku."
          ],
          [
            "Say “I don’t want tea. I want coffee.”",
            "chahaa beeda. kaafi beeku."
          ]
        ]
      }
    ]
  },
  {
    "id": "usual-routine",
    "title": "The usual routine",
    "scene": "tea",
    "alt": "A family tea break.",
    "intro": "Rahul and Kirti talk about their day. Mihir mentions Anjali, his girlfriend, and Riya brings up her boyfriend Manas.",
    "dialogue": [
      [
        "Kirti",
        "niinu dhinaa eenu maadthiiyaa?",
        "What do you do every day?"
      ],
      [
        "Rahul",
        "naanu dhinaa kelasa maadthiini.",
        "I work every day."
      ],
      [
        "Mihir",
        "Anjali Kannada kaliyuthaale.",
        "Anjali learns Kannada."
      ],
      [
        "Riya",
        "Manas dhinaa oodhthaane.",
        "Manas reads every day."
      ],
      [
        "Kirti",
        "naanu kuudaa Kannada kaliyuthiini.",
        "I learn Kannada too."
      ]
    ],
    "words": [
      [
        "dhinaa",
        "every day"
      ],
      [
        "kelasa",
        "work"
      ],
      [
        "eenu",
        "what"
      ],
      [
        "kuudaa",
        "also / too"
      ]
    ],
    "lessons": [
      {
        "id": "nonpast",
        "title": "Talk about a routine",
        "pattern": "naanu + action ending in -thiini",
        "explain": "For everyday routines, maadthiini means “I do” and hoogthiini means “I go.” Put the action at the end. dhinaa makes the daily routine explicit.",
        "note": "The same form describes future plans with a future time word. Short spoken stems such as maad- and bar- are used consistently here.",
        "examples": [
          [
            "naanu dhinaa kelasa maadthiini.",
            "I work every day."
          ],
          [
            "naanu dhinaa chahaa kudithiini.",
            "I drink tea every day."
          ],
          [
            "naanu dhinaa oodhthiini.",
            "I read every day."
          ]
        ],
        "drills": [
          [
            "Say “I drink tea every day.”",
            "naanu dhinaa chahaa kudithiini."
          ],
          [
            "Say “I read every day.”",
            "naanu dhinaa oodhthiini."
          ]
        ]
      },
      {
        "id": "person-endings",
        "title": "Change who does it",
        "pattern": "naanu -thiini / avanu -thaane / avalu -thaale / avaru -thaare",
        "explain": "Kannada changes the action ending with the subject. Rahul maadthaane, Kirti maadthaale, and amma maadthaare use the same action with different endings.",
        "note": "Use respectful -thaare for Bharath, Mamatha, Meera, and Prashanth. Names alone do not remove the need for agreement.",
        "examples": [
          [
            "Rahul kelasa maadthaane.",
            "Rahul works."
          ],
          [
            "Kirti kelasa maadthaale.",
            "Kirti works."
          ],
          [
            "amma kelasa maadthaare.",
            "Mum works."
          ]
        ],
        "drills": [
          [
            "Say “Kirti works.”",
            "Kirti kelasa maadthaale."
          ],
          [
            "Say “Mum works.”",
            "amma kelasa maadthaare."
          ]
        ]
      },
      {
        "id": "also",
        "title": "Add someone to the picture",
        "pattern": "person + kuudaa + rest of sentence",
        "explain": "Put kuudaa after a person or thing to add “too.” Keep the verb ending matched to the person.",
        "note": "naavu means “we.” Its nonpast ending is -thiivi. naavuu is another common way of saying “we too,” but kuudaa keeps this pattern easy to see.",
        "examples": [
          [
            "naanu kuudaa barthiini.",
            "I’ll come too."
          ],
          [
            "Kirti kuudaa barthaale.",
            "Kirti will come too."
          ],
          [
            "naavu kuudaa hoogthiivi.",
            "We’ll go too."
          ]
        ],
        "drills": [
          [
            "Say “Kirti will come too.”",
            "Kirti kuudaa barthaale."
          ],
          [
            "Say “We’ll go too.”",
            "naavu kuudaa hoogthiivi."
          ]
        ]
      }
    ]
  },
  {
    "id": "rain-delay",
    "title": "The rain delay",
    "scene": "rain",
    "alt": "Two people sharing an umbrella.",
    "intro": "A shower delays everyone. Rahul asks Mihir about yesterday, and Riya checks whether Manas came.",
    "dialogue": [
      [
        "Rahul",
        "niinu ninne elli hoodhe?",
        "Where did you go yesterday?"
      ],
      [
        "Mihir",
        "naanu Anjali manege hoodhe.",
        "I went to Anjali’s house."
      ],
      [
        "Riya",
        "Manas bandhanaa?",
        "Did Manas come?"
      ],
      [
        "Mihir",
        "haudhu, bandha.",
        "Yes, he came."
      ],
      [
        "Kirti",
        "naanu ninne baralilla.",
        "I didn’t come yesterday."
      ]
    ],
    "words": [
      [
        "ninne",
        "yesterday"
      ],
      [
        "male",
        "rain"
      ],
      [
        "manege",
        "to the house / home"
      ],
      [
        "bandha",
        "he came"
      ]
    ],
    "lessons": [
      {
        "id": "past",
        "title": "Say what happened",
        "pattern": "naanu + past form",
        "explain": "Learn the past as a new form. barthiini becomes bandhe, “I came”; hoogthiini becomes hoodhe, “I went.” maadidhe means “I did.”",
        "note": "A first-person past form often also serves familiar “you.” Third-person endings differ, for example bandha “he came” and bandhalu “she came.”",
        "examples": [
          [
            "naanu ninne bandhe.",
            "I came yesterday."
          ],
          [
            "naanu manege hoodhe.",
            "I went home."
          ],
          [
            "naanu kelasa maadidhe.",
            "I did the work."
          ]
        ],
        "drills": [
          [
            "Say “I went home.”",
            "naanu manege hoodhe."
          ],
          [
            "Say “I did the work.”",
            "naanu kelasa maadidhe."
          ]
        ]
      },
      {
        "id": "past-question",
        "title": "Ask about yesterday",
        "pattern": "niinu + past form + yaa?",
        "explain": "With a familiar “you,” add yaa after a past form ending in e. bandhe becomes bandheyaa? “Did you come?” A male third-person bandha becomes bandhanaa?",
        "note": "The familiar questions here use niinu. With elders, learn the respectful past forms as a separate pattern. The index labels them explicitly so that present and past questions stay distinct.",
        "examples": [
          [
            "niinu ninne bandheyaa?",
            "Did you come yesterday?"
          ],
          [
            "niinu manege hoodheyaa?",
            "Did you go home?"
          ],
          [
            "Manas bandhanaa?",
            "Did Manas come?"
          ]
        ],
        "drills": [
          [
            "Say “Did you go home?”",
            "niinu manege hoodheyaa?"
          ],
          [
            "Say “Did Manas come?”",
            "Manas bandhanaa?"
          ]
        ]
      },
      {
        "id": "past-negative",
        "title": "Say what did not happen",
        "pattern": "action infinitive + illa",
        "explain": "baralilla means “didn’t come,” hoogalilla “didn’t go,” and maadalilla “didn’t do.” These negatives work across persons.",
        "note": "Fast speech often shortens maadalilla to maadlilla. We keep the fuller form so the pieces are easier to recognise.",
        "examples": [
          [
            "naanu ninne baralilla.",
            "I didn’t come yesterday."
          ],
          [
            "Mihir hoogalilla.",
            "Mihir didn’t go."
          ],
          [
            "naanu kelasa maadalilla.",
            "I didn’t do the work."
          ]
        ],
        "drills": [
          [
            "Say “Mihir didn’t go.”",
            "Mihir hoogalilla."
          ],
          [
            "Say “I didn’t do the work.”",
            "naanu kelasa maadalilla."
          ]
        ]
      }
    ]
  },
  {
    "id": "tomorrows-plan",
    "title": "Tomorrow’s plan",
    "scene": "porch",
    "alt": "A couple making plans.",
    "intro": "Rahul and Kirti arrange an outing. Riya and Manas may join; Mihir wants to bring Anjali.",
    "dialogue": [
      [
        "Kirti",
        "naale eenu maadthiiyaa?",
        "What will you do tomorrow?"
      ],
      [
        "Rahul",
        "naanu sanje barthiini.",
        "I’ll come in the evening."
      ],
      [
        "Kirti",
        "aaru gantege sigoona.",
        "Let’s meet at six."
      ],
      [
        "Mihir",
        "naanu Anjali jothe barthiini.",
        "I’ll come with Anjali."
      ],
      [
        "Riya",
        "Manas yaavaaga barthaane?",
        "When will Manas come?"
      ]
    ],
    "words": [
      [
        "naale",
        "tomorrow"
      ],
      [
        "sanje",
        "evening"
      ],
      [
        "aaru gantege",
        "at six o’clock"
      ],
      [
        "jothe",
        "with"
      ]
    ],
    "lessons": [
      {
        "id": "future",
        "title": "Use the routine form for plans",
        "pattern": "future time + nonpast action",
        "explain": "With naale “tomorrow,” the same nonpast form becomes a future plan. You do not need a separate future conjugation for these everyday conversations.",
        "note": "maadthiini is “I do” or “I’ll do.” maadtha idhdhiini is “I’m doing.” The ongoing form gets its own lesson in Chapter 9.",
        "examples": [
          [
            "naanu naale barthiini.",
            "I’ll come tomorrow."
          ],
          [
            "Kirti sanje barthaale.",
            "Kirti will come in the evening."
          ],
          [
            "naavu naale hoogthiivi.",
            "We’ll go tomorrow."
          ]
        ],
        "drills": [
          [
            "Say “Kirti will come in the evening.”",
            "Kirti sanje barthaale."
          ],
          [
            "Say “We’ll go tomorrow.”",
            "naavu naale hoogthiivi."
          ]
        ]
      },
      {
        "id": "suggestion",
        "title": "Suggest doing something together",
        "pattern": "action + -oona",
        "explain": "sigoona means “let’s meet.” hoogoona means “let’s go” and maadoona “let’s do it.” These include the speaker and the other person.",
        "note": "A rising question tone makes hoogoona? into “Shall we go?” It is a suggestion, rather than the ordinary future “we’ll go.”",
        "examples": [
          [
            "naale sigoona.",
            "Let’s meet tomorrow."
          ],
          [
            "manege hoogoona.",
            "Let’s go home."
          ],
          [
            "chahaa maadoona.",
            "Let’s make tea."
          ]
        ],
        "drills": [
          [
            "Say “Let’s go home.”",
            "manege hoogoona."
          ],
          [
            "Say “Let’s make tea.”",
            "chahaa maadoona."
          ]
        ]
      },
      {
        "id": "when",
        "title": "Ask when someone will come",
        "pattern": "yaavaaga + action?",
        "explain": "Put yaavaaga “when” before the action. maadthiiyaa is a familiar “you” question, and barthiiraa is respectful.",
        "note": "In a question-word question the question word often carries enough information. Manas yaavaaga barthaane? keeps the ordinary third-person ending.",
        "examples": [
          [
            "Manas yaavaaga barthaane?",
            "When will Manas come?"
          ],
          [
            "niinu yaavaaga barthiiyaa?",
            "When will you come?"
          ],
          [
            "niivu yaavaaga barthiiraa?",
            "When will you come? (respectful)"
          ]
        ],
        "drills": [
          [
            "Say “When will you come?”",
            "niinu yaavaaga barthiiyaa?"
          ],
          [
            "Say “When will you come? (respectful)”",
            "niivu yaavaaga barthiiraa?"
          ]
        ]
      }
    ]
  },
  {
    "id": "one-small-favor",
    "title": "One small favour",
    "scene": "tea",
    "alt": "A family tea break.",
    "intro": "Bharath and Mamatha prepare lunch. Rahul offers help while Meera asks Mihir for water.",
    "dialogue": [
      [
        "Meera",
        "Mihir, swalpa niiru kodi.",
        "Mihir, please give me a little water."
      ],
      [
        "Mihir",
        "sari.",
        "Okay."
      ],
      [
        "Rahul",
        "amma, naanu chahaa maadalaa?",
        "Mum, shall I make tea?"
      ],
      [
        "Mamatha",
        "maadu.",
        "Do it."
      ],
      [
        "Kirti",
        "nanage ivatthu barakke aagalla.",
        "I can’t come today."
      ]
    ],
    "words": [
      [
        "swalpa",
        "a little"
      ],
      [
        "sari",
        "okay"
      ],
      [
        "ivatthu",
        "today"
      ],
      [
        "kodi",
        "give, polite"
      ]
    ],
    "lessons": [
      {
        "id": "request",
        "title": "Ask someone to do something",
        "pattern": "polite action form",
        "explain": "kodi is a polite “give,” maadi “do,” hoogi “go,” and banni “come.” swalpa softens many everyday requests.",
        "note": "Use the polite form with elders, guests, and unfamiliar people. A familiar command like maadu is normal from Mamatha to her son.",
        "examples": [
          [
            "swalpa niiru kodi.",
            "Please give me a little water."
          ],
          [
            "illi banni.",
            "Please come here."
          ],
          [
            "ee kelasa maadi.",
            "Please do this work."
          ]
        ],
        "drills": [
          [
            "Say “Please come here.”",
            "illi banni."
          ],
          [
            "Say “Please do this work.”",
            "ee kelasa maadi."
          ]
        ]
      },
      {
        "id": "offer",
        "title": "Offer to do something",
        "pattern": "naanu + action in -alaa?",
        "explain": "maadalaa? asks “Shall I do it?” baralaa? asks “Shall I come?” The offer concerns the speaker’s action.",
        "note": "Compare maadoona “let’s do it” with maadalaa? “shall I do it?” Learn the whole endings before trying new verbs.",
        "examples": [
          [
            "naanu chahaa maadalaa?",
            "Shall I make tea?"
          ],
          [
            "naanu baralaa?",
            "Shall I come?"
          ],
          [
            "naanu hoogalaa?",
            "Shall I go?"
          ]
        ],
        "drills": [
          [
            "Say “Shall I come?”",
            "naanu baralaa?"
          ],
          [
            "Say “Shall I go?”",
            "naanu hoogalaa?"
          ]
        ]
      },
      {
        "id": "ability",
        "title": "Say whether an action is possible",
        "pattern": "nanage + action in -akke + aagutthe / aagalla",
        "explain": "nanage barakke aagutthe means “I can come,” literally that coming works for me. aagalla makes it impossible. This is useful for availability and practical ability.",
        "note": "barakke is conversational. aagalla says the action does not work or is not possible. bahudhu in the index covers permission or possibility and does not express every kind of learned skill.",
        "examples": [
          [
            "nanage barakke aagutthe.",
            "I can come."
          ],
          [
            "nanage ivatthu barakke aagalla.",
            "I can’t come today."
          ],
          [
            "ninage naale barakke aagutthaa?",
            "Can you come tomorrow?"
          ]
        ],
        "drills": [
          [
            "Say “I can’t come today.”",
            "nanage ivatthu barakke aagalla."
          ],
          [
            "Say “Can you come tomorrow?”",
            "ninage naale barakke aagutthaa?"
          ]
        ]
      }
    ]
  },
  {
    "id": "see-you-tomorrow",
    "title": "See you tomorrow",
    "scene": "porch",
    "alt": "A couple making plans.",
    "intro": "The family agrees on a plan. Aria wants tea, Mihir checks the rain, and Rahul and Kirti arrange to meet.",
    "dialogue": [
      [
        "Aria",
        "nanage chahaa ishta.",
        "I like tea."
      ],
      [
        "Riya",
        "nanage kuudaa. aadhare, iiga beeda.",
        "Me too. But I don’t want any now."
      ],
      [
        "Mihir",
        "male bandhare, manege hoogoona.",
        "If it rains, let’s go home."
      ],
      [
        "Rahul",
        "sari. naale sigoona.",
        "Okay. See you tomorrow."
      ],
      [
        "Kirti",
        "naanu sanje barthiini.",
        "I’ll come in the evening."
      ]
    ],
    "words": [
      [
        "ishta",
        "liked / a liking"
      ],
      [
        "aadhare",
        "but"
      ],
      [
        "iiga",
        "now"
      ],
      [
        "male bandhare",
        "if it rains"
      ]
    ],
    "lessons": [
      {
        "id": "like",
        "title": "Talk about what you like",
        "pattern": "nanage + thing + ishta",
        "explain": "Use nanage again, this time with ishta. nanage chahaa ishta means “I like tea.” ishta illa means “don’t like.”",
        "note": "Wanting a drink now and liking it in general are different. beeku expresses wanting; ishta expresses liking.",
        "examples": [
          [
            "nanage chahaa ishta.",
            "I like tea."
          ],
          [
            "nanage kaafi ishta illa.",
            "I don’t like coffee."
          ],
          [
            "ninage chahaa ishtaa?",
            "Do you like tea?"
          ]
        ],
        "drills": [
          [
            "Say “I don’t like coffee.”",
            "nanage kaafi ishta illa."
          ],
          [
            "Say “Do you like tea?”",
            "ninage chahaa ishtaa?"
          ]
        ]
      },
      {
        "id": "but",
        "title": "Add a contrasting detail",
        "pattern": "sentence + aadhare + sentence",
        "explain": "Use aadhare to join a statement to a contrasting detail. Each side can keep the word order you already know.",
        "note": "You may hear aadre in faster speech. We use aadhare throughout to keep one spelling for the form.",
        "examples": [
          [
            "chahaa idhe, aadhare kaafi illa.",
            "There’s tea, but there’s no coffee."
          ],
          [
            "nanage chahaa ishta, aadhare iiga beeda.",
            "I like tea, but I don’t want any now."
          ],
          [
            "naanu barthiini, aadhare Mihir baralla.",
            "I’ll come, but Mihir won’t."
          ]
        ],
        "drills": [
          [
            "Say “I like tea, but I don’t want any now.”",
            "nanage chahaa ishta, aadhare iiga beeda."
          ],
          [
            "Say “I’ll come, but Mihir won’t.”",
            "naanu barthiini, aadhare Mihir baralla."
          ]
        ]
      },
      {
        "id": "if",
        "title": "Make a simple condition",
        "pattern": "condition in -are + result",
        "explain": "bandhare means “if someone comes.” male bandhare means “if it rains.” maadidhare means “if someone does it.” Follow with what happens then.",
        "note": "The conditional does not change for I, you, or she in this pattern. Learn hoogalilla “didn’t go” separately from hoogalla “won’t go / don’t go.”",
        "examples": [
          [
            "male bandhare, manege hoogoona.",
            "If it rains, let’s go home."
          ],
          [
            "niinu bandhare, naanu barthiini.",
            "If you come, I’ll come."
          ],
          [
            "samaya idhdhare, sigoona.",
            "If there’s time, let’s meet."
          ]
        ],
        "drills": [
          [
            "Say “If you come, I’ll come.”",
            "niinu bandhare, naanu barthiini."
          ],
          [
            "Say “If there’s time, let’s meet.”",
            "samaya idhdhare, sigoona."
          ]
        ]
      }
    ]
  },
  {
    "id": "more-things-to-do",
    "title": "More things to do",
    "scene": "tea",
    "alt": "A family tea break.",
    "intro": "Bharath checks on the preparations. Mamatha makes tea, Mihir reads, and the couples make plans for the next day.",
    "dialogue": [
      [
        "Bharath",
        "Rahul, iiga eenu maadtha idhdhiiyaa?",
        "Rahul, what are you doing now?"
      ],
      [
        "Rahul",
        "naanu chahaa maadtha idhdhiini.",
        "I’m making tea."
      ],
      [
        "Mihir",
        "naanu pusthaka oodhtha idhdhiini.",
        "I’m reading a book."
      ],
      [
        "Mamatha",
        "naale beega barabeeku.",
        "You need to come early tomorrow."
      ],
      [
        "Riya",
        "sari. Manas jothe barthiini.",
        "Okay. I’ll come with Manas."
      ],
      [
        "Manas",
        "naale yaavaaga sigoona?",
        "When shall we meet tomorrow?"
      ],
      [
        "Anjali",
        "naanu kuudaa sanje barthiini.",
        "I’ll come in the evening too."
      ]
    ],
    "words": [
      [
        "pusthaka",
        "book"
      ],
      [
        "beega",
        "early / quickly"
      ],
      [
        "maadtha idhdhiini",
        "I am doing"
      ],
      [
        "barabeeku",
        "need to come"
      ]
    ],
    "lessons": [
      {
        "id": "ongoing",
        "title": "Say what is happening now",
        "pattern": "action in -tha / -thaa + being form",
        "explain": "maadtha idhdhiini is “I’m doing.” hoogtha idhdhiini is “I’m going.” Keep the auxiliary visible as a separate word here. The person ending is on idhdhiini.",
        "note": "With a familiar man use idhdhaane, with a familiar woman idhdhaale, and with an elder idhdhaare. Some speakers lengthen the a before the auxiliary.",
        "examples": [
          [
            "naanu chahaa maadtha idhdhiini.",
            "I’m making tea."
          ],
          [
            "Kirti hoogtha idhdhaale.",
            "Kirti is going."
          ],
          [
            "amma chahaa maadtha idhdhaare.",
            "Mum is making tea."
          ]
        ],
        "drills": [
          [
            "Say “Kirti is going.”",
            "Kirti hoogtha idhdhaale."
          ],
          [
            "Say “Mum is making tea.”",
            "amma chahaa maadtha idhdhaare."
          ]
        ]
      },
      {
        "id": "more-past",
        "title": "Use more everyday past forms",
        "pattern": "kudidhe / thindhe / noodidhe / oodhidhe",
        "explain": "Different verbs have different past stems. kudidhe is “I drank,” thindhe “I ate,” noodidhe “I saw,” and oodhidhe “I read.” Use the index to compare them.",
        "note": "In thindhe the first th and the dh are dental stops. In kudidhe the first d is curled back, while dh is dental. Avoid turning th into the English sound in “thin.”",
        "examples": [
          [
            "naanu niiru kudidhe.",
            "I drank water."
          ],
          [
            "naanu thindhe.",
            "I ate."
          ],
          [
            "naanu pusthaka oodhidhe.",
            "I read a book."
          ]
        ],
        "drills": [
          [
            "Say “I ate.”",
            "naanu thindhe."
          ],
          [
            "Say “I read a book.”",
            "naanu pusthaka oodhidhe."
          ]
        ]
      },
      {
        "id": "need-and-dont",
        "title": "Say what needs doing",
        "pattern": "action in -a + beeku / beeda / beedi",
        "explain": "barabeeku means “need to come.” maadabeeku means “need to do.” A negative instruction uses beeda for familiar “you” and beedi for respectful “you.”",
        "note": "These are conventional grammatical forms, so the book writes maadabeeku together. Ongoing auxiliary phrases remain spaced. The index includes reference forms even when a lesson does not use them.",
        "examples": [
          [
            "naale beega barabeeku.",
            "You need to come early tomorrow."
          ],
          [
            "naanu kelasa maadabeeku.",
            "I need to do the work."
          ],
          [
            "iiga hoogabeedi.",
            "Please don’t go now."
          ]
        ],
        "drills": [
          [
            "Say “I need to do the work.”",
            "naanu kelasa maadabeeku."
          ],
          [
            "Say “Please don’t go now.”",
            "iiga hoogabeedi."
          ]
        ]
      }
    ]
  }
];
const verbLexicon = [
  [
    "do / make",
    "maadu",
    [
      [
        "maadu",
        "Headword"
      ],
      [
        "maadthiini",
        "Nonpast — I"
      ],
      [
        "maadthiivi",
        "Nonpast — we"
      ],
      [
        "maadthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "maadthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "maadthaane",
        "Nonpast — he"
      ],
      [
        "maadthaale",
        "Nonpast — she"
      ],
      [
        "maadthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "maadthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "maadthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "maadalla",
        "Nonpast negative — all persons"
      ],
      [
        "maadidhe",
        "Past — I / familiar you"
      ],
      [
        "maadidhvi",
        "Past — we"
      ],
      [
        "maadidhri",
        "Past — you, respectful"
      ],
      [
        "maadidha",
        "Past — he"
      ],
      [
        "maadidhalu",
        "Past — she"
      ],
      [
        "maadidhru",
        "Past — they / respectful person"
      ],
      [
        "maadidheyaa",
        "Past question — familiar you"
      ],
      [
        "maadidhraa",
        "Past question — respectful you"
      ],
      [
        "maadalilla",
        "Past negative — all persons"
      ],
      [
        "maadtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "maadtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "maadtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "maadtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "maadtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "maadtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "maadtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "maadtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "maadtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "maadalu",
        "Infinitive"
      ],
      [
        "maadi",
        "Polite instruction"
      ],
      [
        "maadabeeda",
        "Negative instruction — familiar"
      ],
      [
        "maadabeedi",
        "Negative instruction — respectful"
      ],
      [
        "maadoona",
        "Let’s / suggestion"
      ],
      [
        "maadalaa",
        "Shall I? / offer"
      ],
      [
        "maadabeeku",
        "Need to / should"
      ],
      [
        "maadabahudhu",
        "May / possibility"
      ],
      [
        "maadabahudhaa",
        "May I? / permission question"
      ],
      [
        "maadidhare",
        "If / conditional"
      ],
      [
        "maadakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "maadakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "maadakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "go",
    "hoogu",
    [
      [
        "hoogu",
        "Headword"
      ],
      [
        "hoogthiini",
        "Nonpast — I"
      ],
      [
        "hoogthiivi",
        "Nonpast — we"
      ],
      [
        "hoogthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "hoogthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "hoogthaane",
        "Nonpast — he"
      ],
      [
        "hoogthaale",
        "Nonpast — she"
      ],
      [
        "hoogthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "hoogthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "hoogthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "hoogalla",
        "Nonpast negative — all persons"
      ],
      [
        "hoodhe",
        "Past — I / familiar you"
      ],
      [
        "hoodhvi",
        "Past — we"
      ],
      [
        "hoodhri",
        "Past — you, respectful"
      ],
      [
        "hoodha",
        "Past — he"
      ],
      [
        "hoodhalu",
        "Past — she"
      ],
      [
        "hoodhru",
        "Past — they / respectful person"
      ],
      [
        "hoodheyaa",
        "Past question — familiar you"
      ],
      [
        "hoodhraa",
        "Past question — respectful you"
      ],
      [
        "hoogalilla",
        "Past negative — all persons"
      ],
      [
        "hoogtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "hoogtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "hoogtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "hoogtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "hoogtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "hoogtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "hoogtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "hoogtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "hoogtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "hoogalu",
        "Infinitive"
      ],
      [
        "hoogi",
        "Polite instruction"
      ],
      [
        "hoogabeeda",
        "Negative instruction — familiar"
      ],
      [
        "hoogabeedi",
        "Negative instruction — respectful"
      ],
      [
        "hoogoona",
        "Let’s / suggestion"
      ],
      [
        "hoogalaa",
        "Shall I? / offer"
      ],
      [
        "hoogabeeku",
        "Need to / should"
      ],
      [
        "hoogabahudhu",
        "May / possibility"
      ],
      [
        "hoogabahudhaa",
        "May I? / permission question"
      ],
      [
        "hoodhare",
        "If / conditional"
      ],
      [
        "hoogakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "hoogakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "hoogakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "come",
    "baru",
    [
      [
        "baru",
        "Headword"
      ],
      [
        "barthiini",
        "Nonpast — I"
      ],
      [
        "barthiivi",
        "Nonpast — we"
      ],
      [
        "barthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "barthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "barthaane",
        "Nonpast — he"
      ],
      [
        "barthaale",
        "Nonpast — she"
      ],
      [
        "barthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "barthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "barthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "baralla",
        "Nonpast negative — all persons"
      ],
      [
        "bandhe",
        "Past — I / familiar you"
      ],
      [
        "bandhvi",
        "Past — we"
      ],
      [
        "bandhri",
        "Past — you, respectful"
      ],
      [
        "bandha",
        "Past — he"
      ],
      [
        "bandhalu",
        "Past — she"
      ],
      [
        "bandhru",
        "Past — they / respectful person"
      ],
      [
        "bandheyaa",
        "Past question — familiar you"
      ],
      [
        "bandhraa",
        "Past question — respectful you"
      ],
      [
        "baralilla",
        "Past negative — all persons"
      ],
      [
        "bartha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "bartha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "bartha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "bartha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "bartha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "bartha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "bartha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "bartha idhdhe",
        "Ongoing past — I"
      ],
      [
        "bartha illa",
        "Ongoing negative — all persons"
      ],
      [
        "baralu",
        "Infinitive"
      ],
      [
        "banni",
        "Polite instruction"
      ],
      [
        "barabeeda",
        "Negative instruction — familiar"
      ],
      [
        "barabeedi",
        "Negative instruction — respectful"
      ],
      [
        "baroona",
        "Let’s / suggestion"
      ],
      [
        "baralaa",
        "Shall I? / offer"
      ],
      [
        "barabeeku",
        "Need to / should"
      ],
      [
        "barabahudhu",
        "May / possibility"
      ],
      [
        "barabahudhaa",
        "May I? / permission question"
      ],
      [
        "bandhare",
        "If / conditional"
      ],
      [
        "barakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "barakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "barakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "drink",
    "kudi",
    [
      [
        "kudi",
        "Headword"
      ],
      [
        "kudithiini",
        "Nonpast — I"
      ],
      [
        "kudithiivi",
        "Nonpast — we"
      ],
      [
        "kudithiiya",
        "Nonpast — you, familiar"
      ],
      [
        "kudithiiri",
        "Nonpast — you, respectful"
      ],
      [
        "kudithaane",
        "Nonpast — he"
      ],
      [
        "kudithaale",
        "Nonpast — she"
      ],
      [
        "kudithaare",
        "Nonpast — they / respectful person"
      ],
      [
        "kudithiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "kudithiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "kudiyalla",
        "Nonpast negative — all persons"
      ],
      [
        "kudidhe",
        "Past — I / familiar you"
      ],
      [
        "kudidhvi",
        "Past — we"
      ],
      [
        "kudidhri",
        "Past — you, respectful"
      ],
      [
        "kudidha",
        "Past — he"
      ],
      [
        "kudidhalu",
        "Past — she"
      ],
      [
        "kudidhru",
        "Past — they / respectful person"
      ],
      [
        "kudidheyaa",
        "Past question — familiar you"
      ],
      [
        "kudidhraa",
        "Past question — respectful you"
      ],
      [
        "kudiyalilla",
        "Past negative — all persons"
      ],
      [
        "kuditha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "kuditha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "kuditha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "kuditha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "kuditha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "kuditha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "kuditha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "kuditha idhdhe",
        "Ongoing past — I"
      ],
      [
        "kuditha illa",
        "Ongoing negative — all persons"
      ],
      [
        "kudiyalu",
        "Infinitive"
      ],
      [
        "kudiyiri",
        "Polite instruction"
      ],
      [
        "kudiyabeeda",
        "Negative instruction — familiar"
      ],
      [
        "kudiyabeedi",
        "Negative instruction — respectful"
      ],
      [
        "kudiyoona",
        "Let’s / suggestion"
      ],
      [
        "kudiyalaa",
        "Shall I? / offer"
      ],
      [
        "kudiyabeeku",
        "Need to / should"
      ],
      [
        "kudiyabahudhu",
        "May / possibility"
      ],
      [
        "kudiyabahudhaa",
        "May I? / permission question"
      ],
      [
        "kudidhare",
        "If / conditional"
      ],
      [
        "kudiyakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "kudiyakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "kudiyakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "eat",
    "thinnu",
    [
      [
        "thinnu",
        "Headword"
      ],
      [
        "thinthiini",
        "Nonpast — I"
      ],
      [
        "thinthiivi",
        "Nonpast — we"
      ],
      [
        "thinthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "thinthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "thinthaane",
        "Nonpast — he"
      ],
      [
        "thinthaale",
        "Nonpast — she"
      ],
      [
        "thinthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "thinthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "thinthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "thinnalla",
        "Nonpast negative — all persons"
      ],
      [
        "thindhe",
        "Past — I / familiar you"
      ],
      [
        "thindhvi",
        "Past — we"
      ],
      [
        "thindhri",
        "Past — you, respectful"
      ],
      [
        "thindha",
        "Past — he"
      ],
      [
        "thindhalu",
        "Past — she"
      ],
      [
        "thindhru",
        "Past — they / respectful person"
      ],
      [
        "thindheyaa",
        "Past question — familiar you"
      ],
      [
        "thindhraa",
        "Past question — respectful you"
      ],
      [
        "thinnalilla",
        "Past negative — all persons"
      ],
      [
        "thintha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "thintha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "thintha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "thintha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "thintha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "thintha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "thintha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "thintha idhdhe",
        "Ongoing past — I"
      ],
      [
        "thintha illa",
        "Ongoing negative — all persons"
      ],
      [
        "thinnalu",
        "Infinitive"
      ],
      [
        "thinni",
        "Polite instruction"
      ],
      [
        "thinnabeeda",
        "Negative instruction — familiar"
      ],
      [
        "thinnabeedi",
        "Negative instruction — respectful"
      ],
      [
        "thinnoona",
        "Let’s / suggestion"
      ],
      [
        "thinnalaa",
        "Shall I? / offer"
      ],
      [
        "thinnabeeku",
        "Need to / should"
      ],
      [
        "thinnabahudhu",
        "May / possibility"
      ],
      [
        "thinnabahudhaa",
        "May I? / permission question"
      ],
      [
        "thindhare",
        "If / conditional"
      ],
      [
        "thinnakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "thinnakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "thinnakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "see / look",
    "noodu",
    [
      [
        "noodu",
        "Headword"
      ],
      [
        "noodthiini",
        "Nonpast — I"
      ],
      [
        "noodthiivi",
        "Nonpast — we"
      ],
      [
        "noodthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "noodthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "noodthaane",
        "Nonpast — he"
      ],
      [
        "noodthaale",
        "Nonpast — she"
      ],
      [
        "noodthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "noodthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "noodthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "noodalla",
        "Nonpast negative — all persons"
      ],
      [
        "noodidhe",
        "Past — I / familiar you"
      ],
      [
        "noodidhvi",
        "Past — we"
      ],
      [
        "noodidhri",
        "Past — you, respectful"
      ],
      [
        "noodidha",
        "Past — he"
      ],
      [
        "noodidhalu",
        "Past — she"
      ],
      [
        "noodidhru",
        "Past — they / respectful person"
      ],
      [
        "noodidheyaa",
        "Past question — familiar you"
      ],
      [
        "noodidhraa",
        "Past question — respectful you"
      ],
      [
        "noodalilla",
        "Past negative — all persons"
      ],
      [
        "noodtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "noodtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "noodtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "noodtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "noodtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "noodtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "noodtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "noodtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "noodtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "noodalu",
        "Infinitive"
      ],
      [
        "noodi",
        "Polite instruction"
      ],
      [
        "noodabeeda",
        "Negative instruction — familiar"
      ],
      [
        "noodabeedi",
        "Negative instruction — respectful"
      ],
      [
        "noodoona",
        "Let’s / suggestion"
      ],
      [
        "noodalaa",
        "Shall I? / offer"
      ],
      [
        "noodabeeku",
        "Need to / should"
      ],
      [
        "noodabahudhu",
        "May / possibility"
      ],
      [
        "noodabahudhaa",
        "May I? / permission question"
      ],
      [
        "noodidhare",
        "If / conditional"
      ],
      [
        "noodakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "noodakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "noodakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "read / study",
    "oodhu",
    [
      [
        "oodhu",
        "Headword"
      ],
      [
        "oodhthiini",
        "Nonpast — I"
      ],
      [
        "oodhthiivi",
        "Nonpast — we"
      ],
      [
        "oodhthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "oodhthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "oodhthaane",
        "Nonpast — he"
      ],
      [
        "oodhthaale",
        "Nonpast — she"
      ],
      [
        "oodhthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "oodhthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "oodhthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "oodhalla",
        "Nonpast negative — all persons"
      ],
      [
        "oodhidhe",
        "Past — I / familiar you"
      ],
      [
        "oodhidhvi",
        "Past — we"
      ],
      [
        "oodhidhri",
        "Past — you, respectful"
      ],
      [
        "oodhidha",
        "Past — he"
      ],
      [
        "oodhidhalu",
        "Past — she"
      ],
      [
        "oodhidhru",
        "Past — they / respectful person"
      ],
      [
        "oodhidheyaa",
        "Past question — familiar you"
      ],
      [
        "oodhidhraa",
        "Past question — respectful you"
      ],
      [
        "oodhalilla",
        "Past negative — all persons"
      ],
      [
        "oodhtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "oodhtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "oodhtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "oodhtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "oodhtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "oodhtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "oodhtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "oodhtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "oodhtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "oodhalu",
        "Infinitive"
      ],
      [
        "oodhi",
        "Polite instruction"
      ],
      [
        "oodhabeeda",
        "Negative instruction — familiar"
      ],
      [
        "oodhabeedi",
        "Negative instruction — respectful"
      ],
      [
        "oodhoona",
        "Let’s / suggestion"
      ],
      [
        "oodhalaa",
        "Shall I? / offer"
      ],
      [
        "oodhabeeku",
        "Need to / should"
      ],
      [
        "oodhabahudhu",
        "May / possibility"
      ],
      [
        "oodhabahudhaa",
        "May I? / permission question"
      ],
      [
        "oodhidhare",
        "If / conditional"
      ],
      [
        "oodhakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "oodhakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "oodhakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "learn",
    "kali",
    [
      [
        "kali",
        "Headword"
      ],
      [
        "kaliyuthiini",
        "Nonpast — I"
      ],
      [
        "kaliyuthiivi",
        "Nonpast — we"
      ],
      [
        "kaliyuthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "kaliyuthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "kaliyuthaane",
        "Nonpast — he"
      ],
      [
        "kaliyuthaale",
        "Nonpast — she"
      ],
      [
        "kaliyuthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "kaliyuthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "kaliyuthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "kaliyalla",
        "Nonpast negative — all persons"
      ],
      [
        "kalithe",
        "Past — I / familiar you"
      ],
      [
        "kalithvi",
        "Past — we"
      ],
      [
        "kalithri",
        "Past — you, respectful"
      ],
      [
        "kalitha",
        "Past — he"
      ],
      [
        "kalithalu",
        "Past — she"
      ],
      [
        "kalithru",
        "Past — they / respectful person"
      ],
      [
        "kalitheyaa",
        "Past question — familiar you"
      ],
      [
        "kalithraa",
        "Past question — respectful you"
      ],
      [
        "kaliyalilla",
        "Past negative — all persons"
      ],
      [
        "kaliyutha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "kaliyutha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "kaliyutha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "kaliyutha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "kaliyutha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "kaliyutha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "kaliyutha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "kaliyutha idhdhe",
        "Ongoing past — I"
      ],
      [
        "kaliyutha illa",
        "Ongoing negative — all persons"
      ],
      [
        "kaliyalu",
        "Infinitive"
      ],
      [
        "kaliyiri",
        "Polite instruction"
      ],
      [
        "kaliyabeeda",
        "Negative instruction — familiar"
      ],
      [
        "kaliyabeedi",
        "Negative instruction — respectful"
      ],
      [
        "kaliyoona",
        "Let’s / suggestion"
      ],
      [
        "kaliyalaa",
        "Shall I? / offer"
      ],
      [
        "kaliyabeeku",
        "Need to / should"
      ],
      [
        "kaliyabahudhu",
        "May / possibility"
      ],
      [
        "kaliyabahudhaa",
        "May I? / permission question"
      ],
      [
        "kalithare",
        "If / conditional"
      ],
      [
        "kaliyakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "kaliyakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "kaliyakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "give",
    "kodu",
    [
      [
        "kodu",
        "Headword"
      ],
      [
        "kodthiini",
        "Nonpast — I"
      ],
      [
        "kodthiivi",
        "Nonpast — we"
      ],
      [
        "kodthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "kodthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "kodthaane",
        "Nonpast — he"
      ],
      [
        "kodthaale",
        "Nonpast — she"
      ],
      [
        "kodthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "kodthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "kodthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "kodalla",
        "Nonpast negative — all persons"
      ],
      [
        "kotte",
        "Past — I / familiar you"
      ],
      [
        "kottvi",
        "Past — we"
      ],
      [
        "kottri",
        "Past — you, respectful"
      ],
      [
        "kotta",
        "Past — he"
      ],
      [
        "kottalu",
        "Past — she"
      ],
      [
        "kottru",
        "Past — they / respectful person"
      ],
      [
        "kotteyaa",
        "Past question — familiar you"
      ],
      [
        "kottraa",
        "Past question — respectful you"
      ],
      [
        "kodalilla",
        "Past negative — all persons"
      ],
      [
        "kodtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "kodtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "kodtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "kodtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "kodtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "kodtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "kodtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "kodtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "kodtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "kodalu",
        "Infinitive"
      ],
      [
        "kodi",
        "Polite instruction"
      ],
      [
        "kodabeeda",
        "Negative instruction — familiar"
      ],
      [
        "kodabeedi",
        "Negative instruction — respectful"
      ],
      [
        "kodoona",
        "Let’s / suggestion"
      ],
      [
        "kodalaa",
        "Shall I? / offer"
      ],
      [
        "kodabeeku",
        "Need to / should"
      ],
      [
        "kodabahudhu",
        "May / possibility"
      ],
      [
        "kodabahudhaa",
        "May I? / permission question"
      ],
      [
        "kottare",
        "If / conditional"
      ],
      [
        "kodakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "kodakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "kodakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "bring",
    "tharu",
    [
      [
        "tharu",
        "Headword"
      ],
      [
        "tharthiini",
        "Nonpast — I"
      ],
      [
        "tharthiivi",
        "Nonpast — we"
      ],
      [
        "tharthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "tharthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "tharthaane",
        "Nonpast — he"
      ],
      [
        "tharthaale",
        "Nonpast — she"
      ],
      [
        "tharthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "tharthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "tharthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "tharalla",
        "Nonpast negative — all persons"
      ],
      [
        "thandhe",
        "Past — I / familiar you"
      ],
      [
        "thandhvi",
        "Past — we"
      ],
      [
        "thandhri",
        "Past — you, respectful"
      ],
      [
        "thandha",
        "Past — he"
      ],
      [
        "thandhalu",
        "Past — she"
      ],
      [
        "thandhru",
        "Past — they / respectful person"
      ],
      [
        "thandheyaa",
        "Past question — familiar you"
      ],
      [
        "thandhraa",
        "Past question — respectful you"
      ],
      [
        "tharalilla",
        "Past negative — all persons"
      ],
      [
        "thartha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "thartha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "thartha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "thartha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "thartha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "thartha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "thartha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "thartha idhdhe",
        "Ongoing past — I"
      ],
      [
        "thartha illa",
        "Ongoing negative — all persons"
      ],
      [
        "tharalu",
        "Infinitive"
      ],
      [
        "thanni",
        "Polite instruction"
      ],
      [
        "tharabeeda",
        "Negative instruction — familiar"
      ],
      [
        "tharabeedi",
        "Negative instruction — respectful"
      ],
      [
        "tharoona",
        "Let’s / suggestion"
      ],
      [
        "tharalaa",
        "Shall I? / offer"
      ],
      [
        "tharabeeku",
        "Need to / should"
      ],
      [
        "tharabahudhu",
        "May / possibility"
      ],
      [
        "tharabahudhaa",
        "May I? / permission question"
      ],
      [
        "thandhare",
        "If / conditional"
      ],
      [
        "tharakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "tharakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "tharakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "meet / be available",
    "sigu",
    [
      [
        "sigu",
        "Headword"
      ],
      [
        "sigthiini",
        "Nonpast — I"
      ],
      [
        "sigthiivi",
        "Nonpast — we"
      ],
      [
        "sigthiiya",
        "Nonpast — you, familiar"
      ],
      [
        "sigthiiri",
        "Nonpast — you, respectful"
      ],
      [
        "sigthaane",
        "Nonpast — he"
      ],
      [
        "sigthaale",
        "Nonpast — she"
      ],
      [
        "sigthaare",
        "Nonpast — they / respectful person"
      ],
      [
        "sigthiiyaa",
        "Nonpast question — familiar you"
      ],
      [
        "sigthiiraa",
        "Nonpast question — respectful you"
      ],
      [
        "sigalla",
        "Nonpast negative — all persons"
      ],
      [
        "sikke",
        "Past — I / familiar you"
      ],
      [
        "sikkvi",
        "Past — we"
      ],
      [
        "sikkri",
        "Past — you, respectful"
      ],
      [
        "sikka",
        "Past — he"
      ],
      [
        "sikkalu",
        "Past — she"
      ],
      [
        "sikkru",
        "Past — they / respectful person"
      ],
      [
        "sikkeyaa",
        "Past question — familiar you"
      ],
      [
        "sikkraa",
        "Past question — respectful you"
      ],
      [
        "sigalilla",
        "Past negative — all persons"
      ],
      [
        "sigtha idhdhiini",
        "Ongoing present — I"
      ],
      [
        "sigtha idhdhiivi",
        "Ongoing present — we"
      ],
      [
        "sigtha idhdhiiya",
        "Ongoing present — you, familiar"
      ],
      [
        "sigtha idhdhiiri",
        "Ongoing present — you, respectful"
      ],
      [
        "sigtha idhdhaane",
        "Ongoing present — he"
      ],
      [
        "sigtha idhdhaale",
        "Ongoing present — she"
      ],
      [
        "sigtha idhdhaare",
        "Ongoing present — they / respectful person"
      ],
      [
        "sigtha idhdhe",
        "Ongoing past — I"
      ],
      [
        "sigtha illa",
        "Ongoing negative — all persons"
      ],
      [
        "sigalu",
        "Infinitive"
      ],
      [
        "sigi",
        "Polite instruction"
      ],
      [
        "sigabeeda",
        "Negative instruction — familiar"
      ],
      [
        "sigabeedi",
        "Negative instruction — respectful"
      ],
      [
        "sigoona",
        "Let’s / suggestion"
      ],
      [
        "sigalaa",
        "Shall I? / offer"
      ],
      [
        "sigabeeku",
        "Need to / should"
      ],
      [
        "sigabahudhu",
        "May / possibility"
      ],
      [
        "sigabahudhaa",
        "May I? / permission question"
      ],
      [
        "sikkare",
        "If / conditional"
      ],
      [
        "sigakke aagutthe",
        "Can / practical possibility"
      ],
      [
        "sigakke aagutthaa",
        "Can you? / practical possibility"
      ],
      [
        "sigakke aagalla",
        "Cannot / practical impossibility"
      ]
    ]
  ],
  [
    "be / stay",
    "iru",
    [
      [
        "iru",
        "Headword / familiar instruction"
      ],
      [
        "idhdhiini",
        "Present — I"
      ],
      [
        "idhdhiivi",
        "Present — we"
      ],
      [
        "idhdhiiya",
        "Present — familiar you"
      ],
      [
        "idhdhiiri",
        "Present — respectful you"
      ],
      [
        "idhdhaane",
        "Present — he"
      ],
      [
        "idhdhaale",
        "Present — she"
      ],
      [
        "idhdhaare",
        "Present — respectful person / they"
      ],
      [
        "idhe",
        "Present — thing"
      ],
      [
        "idheyaa",
        "Question — thing"
      ],
      [
        "idhdhaaraa",
        "Question — respectful person"
      ],
      [
        "illa",
        "Present negative"
      ],
      [
        "idhdhe",
        "Past — I"
      ],
      [
        "idhdharu",
        "Past — respectful person"
      ],
      [
        "itthu",
        "Past — thing"
      ],
      [
        "iralilla",
        "Past negative"
      ],
      [
        "irthiini",
        "Future — I"
      ],
      [
        "iralla",
        "Future negative"
      ],
      [
        "iri",
        "Polite instruction"
      ],
      [
        "irabeeku",
        "Need to be"
      ],
      [
        "idhdhare",
        "If there is / if someone is"
      ]
    ]
  ],
  [
    "want / need",
    "beeku",
    [
      [
        "beeku",
        "Want / need"
      ],
      [
        "beekaa",
        "Question"
      ],
      [
        "beeda",
        "Not wanted"
      ],
      [
        "beekaagitthu",
        "Was needed"
      ],
      [
        "beekaagutthe",
        "Will be needed"
      ],
      [
        "beekaadhare",
        "If needed"
      ]
    ]
  ],
  [
    "like",
    "ishta",
    [
      [
        "ishta",
        "Like"
      ],
      [
        "ishtaa",
        "Question"
      ],
      [
        "ishta illa",
        "Dislike"
      ],
      [
        "ishta itthu",
        "Liked in the past"
      ],
      [
        "ishta iralilla",
        "Did not like in the past"
      ],
      [
        "ishta idhdhare",
        "If liked"
      ]
    ]
  ],
  [
    "be enough",
    "saaku",
    [
      [
        "saaku",
        "Enough"
      ],
      [
        "saakaa",
        "Question"
      ],
      [
        "saakaagalla",
        "Not enough"
      ],
      [
        "saakaayithu",
        "Was enough"
      ],
      [
        "saakaagutthe",
        "Will be enough"
      ]
    ]
  ],
  [
    "become / be possible",
    "aagu",
    [
      [
        "aagu",
        "Headword"
      ],
      [
        "aagutthe",
        "Happens / is possible — thing"
      ],
      [
        "aagutthaa",
        "Question — thing"
      ],
      [
        "aagalla",
        "Not possible"
      ],
      [
        "aayithu",
        "Happened / done — thing"
      ],
      [
        "aayithaa",
        "Past question — thing"
      ],
      [
        "aagalilla",
        "Did not happen"
      ],
      [
        "aadhare",
        "If it happens"
      ],
      [
        "aagabeeku",
        "Need to happen"
      ]
    ]
  ]
];
