const booksData = {
  "dune": {
    title: "Dune",
    author: "Frank Herbert",
    price: 60,
    cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg",
    synopsis: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange, a drug capable of extending life and enhancing consciousness."
  },
  "lotr": {
    title: "The Lord of the Ring",
    author: "J.R.R. Tolkien",
    price: 14.50,
    cover: "https://m.media-amazon.com/images/I/913sMwNHsBL._AC_UF894,1000_QL80_.jpg",
    synopsis: "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive on his doorstep."
  },
  "mockingbird": {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 60,
    cover: "https://cdn.britannica.com/21/182021-050-666DB6B1/book-cover-To-Kill-a-Mockingbird-many-1961.jpg",
    synopsis: "young Scout Finch growing up in 1930s Maycomb, Alabama, as her lawyer father defends a Black man wrongly accused of assaulting a white woman while the kids confront their own assumptions about a reclusive neighbor."
  },
  "volcano": {
    title: "Under the Volcano",
    author: "Malcolm Lowry",
    price: 60,
    cover: "https://m.media-amazon.com/images/I/61ludyMJKeL.jpg",
    synopsis: "following the final day of Geoffrey Firmin, an alcoholic former British consul in Quauhnahuac, Mexico, on the Day of the Dead in November 1938."
  },
  "rye": {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger ",
    price: 60,
    cover: "https://grasiellanovarie-rgb.github.io/Readora-BookShelf-/Asset/Catcher%20in%20the%20rye.jpg",
    synopsis: "J. D. Salinger's 1951 coming-of-age novel following 16-year-old Holden Caulfield over a few pre-Christmas days after he gets kicked out of prep school, as he drifts through New York City and recounts the trip from a California medical or rest facility."  
},
  "1984": {
    title: "1984",
    author: "George Orwell",
    price: 60,
    cover: "https://grasiellanovarie-rgb.github.io/Readora-BookShelf-/Asset/1948.jpg",
    synopsis: "Winston Smith, a low-ranking Party worker in a surveillance-heavy London who quietly rebels against totalitarian rule before being captured, tortured, and broken into loving Big Brother."
  },
  "alchemist": {
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 60,
    cover: "https://grasiellanovarie-rgb.github.io/Readora-BookShelf-/Asset/Alchemist.jpg",
    synopsis: "Follows a young Andalusian shepherd named Santiago who leaves his flock to search for hidden treasure near the Egyptian pyramids after a recurring dream. Along the way, he learns to read omens, overcome fear, and pursue his 'Personal Legend'—only to discover that the literal treasure was waiting back home all along."
  },
  "sherlock": {
    title: "The Adventure of Sherlock Holmes",
    author: "Sir Arthur Conan Doyle",
    price: 60,
    cover: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781398851436/the-adventures-of-sherlock-holmes-9781398851436_hr.jpg",
    synopsis: "A 1892 collection of twelve short stories by Arthur Conan Doyle, narrated by Dr. John Watson, following consulting detective Sherlock Holmes as he cracks cases of blackmail, fraud, theft, and murder across Victorian England."
  },
  "metamorphosis": {
    title: "The Metamorphosis",
    author: "Franz Kafka",
    price: 60,
    cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1699178982i/157112404.jpg",
    synopsis: "Traveling salesman Gregor Samsa wakes up one morning inexplicably transformed into a giant insect. As his physical condition isolates him, the story follows his gradual alienation from his family, who transition from relying on his income to viewing him as an intolerable burden."
  },
  "hujan": {
    title: "Hujan",
    author: "Tere Liye",
    price: 99,
    cover: "https://cdn.thestorygraph.com/9z9lcsbs2oiydlx56ardbb3d2i58",
    synopsis: "Set In the year 2050, a young woman named Lail visits a high-tech neural therapy clinic to permanently erase her memories of rain because every storm triggers unbearable heartbreak."
  },
  "gatsby": {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 204,
    cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1650033243i/41733839.jpg",
    synopsis: "Set In the summer of 1922, narrator Nick Carraway moves to West Egg and becomes neighbors with mysterious millionaire, Jay Gatsby, who throws lavish parties on Long Island in a desperate attempt to win back his former love, Daisy Buchanan, ending in betrayal, a hit-and-run, and murder."
  },
  "it": {
    title: "IT",
    author: "Stephen King",
    price: 235,
    cover: "https://m.media-amazon.com/images/I/71zxzWrAPgL._AC_UF1000,1000_QL80_.jpg",
    synopsis: "Set In the summer of 1922, narrator Nick Carraway moves to West Egg and becomes neighbors with mysterious millionaire, Jay Gatsby, who throws lavish parties on Long Island in a desperate attempt to win back his former love, Daisy Buchanan, ending in betrayal, a hit-and-run, and murder."
  },
  "hp1": {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    price: 185,
    cover: "https://m.media-amazon.com/images/I/819-9vN0wHL._AC_UF894,1000_QL80_.jpg",
    synopsis: "Orphaned Harry Potter discovers on his eleventh birthday that he is a wizard and is invited to attend Hogwarts School of Witchcraft and Wizardry, where he makes loyal friends and uncovers a plot to steal the legendary Philosopher's Stone."
  },
  "hp2": {
    title: "Harry Potter and the Chamber of Secrets",
    author: "J.K. Rowling",
    price: 195,
    cover: "https://res.cloudinary.com/bloomsbury-atlas/image/upload/w_360,c_scale,dpr_1.5/jackets/9781408855669.jpg",
    synopsis: "Harry returns for his second year at Hogwarts despite a house-elf's warning, only to find students being mysteriously petrified after the legendary Chamber of Secrets is opened and a monster is unleashed within the castle."
  },
  "hp3": {
    title: "Harry Potter and the Prisoner of Azkaban",
    author: "J.K. Rowling",
    price: 205,
    cover: "https://m.media-amazon.com/images/I/81NQA1BDlnL._AC_UF894,1000_QL80_.jpg",
    synopsis: "In his third year, Harry learns that Sirius Black, a notorious mass murderer and follower of Lord Voldemort, has escaped from Azkaban prison and is believed to be hunting Harry down at Hogwarts."
  },
  "hp4": {
    title: "Harry Potter and the Goblet of Fire",
    author: "J.K. Rowling",
    price: 235,
    cover: "https://m.media-amazon.com/images/I/81zeKRGCPpL._AC_UF894,1000_QL80_.jpg",
    synopsis: "Hogwarts hosts the Triwizard Tournament between three European wizarding schools, and Harry is mysteriously entered as an underage fourth champion, facing deadly tasks that lead to the return of Lord Voldemort."
  },
  "hp5": {
    title: "Harry Potter and the Order of the Phoenix",
    author: "J.K. Rowling",
    price: 255,
    cover: "https://m.media-amazon.com/images/I/81Budsu1XBL._AC_UF894,1000_QL80_.jpg",
    synopsis: "With the Ministry of Magic refusing to believe Voldemort has returned, Harry secretly trains his classmates in Defense Against the Dark Arts while enduring a tyrannical High Inquisitor and disturbing visions."
  },
  "hp6": {
    title: "Harry Potter and the Half-Blood Prince",
    author: "J.K. Rowling",
    price: 242,
    cover: "https://res.cloudinary.com/bloomsbury-atlas/image/upload/w_360,c_scale,dpr_1.5/jackets/9781408855706.jpg",
    synopsis: "As war engulfs both the wizarding and Muggle worlds, Dumbledore gives Harry private lessons on Voldemort's past to uncover the secret to his immortality, while Harry excels in Potions using a mysterious annotated textbook."
  },
  "hp7": {
    title: "Harry Potter and the Deathly Hallows",
    author: "J.K. Rowling",
    price: 265,
    cover: "https://res.cloudinary.com/bloomsbury-atlas/image/upload/w_568,c_scale,dpr_1.5/jackets/9781408855713.jpg",
    synopsis: "Leaving Hogwarts behind, Harry, Ron, and Hermione embark on a perilous quest across Britain to locate and destroy Voldemort's remaining Horcruxes before the final battle for the wizarding world begins."
  },
  "pj1": {
    title: "The Lightning Thief",
    author: "Rick Riordan",
    price: 175,
    cover: "https://www.readriordan.com/content/uploads/2022/02/FINALPJ_LightningThief_rpkg_CVR.jpg",
    synopsis: "Twelve-year-old Percy Jackson discovers he is a demigod son of Poseidon and must embark on a cross-country quest with his friends Annabeth and Grover to recover Zeus's stolen master lightning bolt and prevent a war among the Greek gods."
  },
  "pj2": {
    title: "The Sea of Monsters",
    author: "Rick Riordan",
    price: 175,
    cover: "https://www.readriordan.com/content/uploads/2022/02/FINALPJ_SeaOfMonsters_rpkg_CVR.jpg",
    synopsis: "When Camp Half-Blood's magical borders are poisoned and Grover goes missing, Percy and Annabeth sail into the perilous Sea of Monsters—the Bermuda Triangle—to retrieve the Golden Fleece and save their sanctuary."
  },
  "pj3": {
    title: "The Titan's Curse",
    author: "Rick Riordan",
    price: 175,
    cover: "https://www.readriordan.com/content/uploads/2022/02/FINALPJ_TitansCurse_rpkg_CVR.jpg",
    synopsis: "After the goddess Artemis and Annabeth are captured by the Titan general Atlas, Percy joins the Hunters of Artemis on a winter quest across America to rescue them before the winter solstice council of the gods."
  },
  "pj4": {
    title: "The Battle of the Labyrinth",
    author: "Rick Riordan",
    price: 185,
    cover: "https://m.media-amazon.com/images/I/9143j9+fwmL._UF1000,1000_QL80_.jpg",
    synopsis: "To stop Kronos's army from invading Camp Half-Blood through an underground entrance, Percy, Annabeth, Grover, and Tyson enter the shifting, deadly Labyrinth built by Daedalus."
  },
  "pj5": {
    title: "The Last Olympian",
    author: "Rick Riordan",
    price: 185,
    cover: "https://www.readriordan.com/content/uploads/2022/02/FINALPJ_LastOlympian_rpkg_CVR-1.jpg",
    synopsis: "As Kronos marches on New York City to destroy Mount Olympus while the gods battle Typhon, Percy and the demigods make a desperate stand to defend Manhattan and fulfill a prophecy that could end Percy's life."
  },
  "pj6": {
    title: "The Chalice of the Gods",
    author: "Rick Riordan",
    price: 215,
    cover: "https://covers.openlibrary.org/b/isbn/9781368098175-L.jpg",
    synopsis: "Hoping for a normal senior year of high school, Percy learns he must complete three quests for the gods to earn recommendation letters for New Rome University, starting with recovering Zeus's stolen cupbearer chalice."
  },
  "pj7": {
    title: "Wrath of the Triple Goddess",
    author: "Rick Riordan",
    price: 225,
    cover: "https://s2.eslite.com/unsafe/fit-in/x900/s.eslite.com/b2b/newItem/2024/06/18/2520_151641043_309_mainCoverImage1.jpg",
    synopsis: "To earn his second college recommendation letter, Percy agrees to pet-sit Hecate's terrifying hellhound and polecat over Halloween week—only for things to go disastrously wrong when his friends accidentally unleash magical chaos."
  },
  "catch22": {
    title: "Catch-22",
    author: "Joseph Heller",
    price: 240,
    cover: "https://covers.openlibrary.org/b/isbn/9781451626650-L.jpg",
    synopsis: "During World War II, US Army Air Forces bombardier Captain John Yossarian tries to survive combat missions while navigating bureaucratic madness and the circular logic of Catch-22."
  },
  "cheese": {
    title: "Who Moved My Cheese?",
    author: "Spencer Johnson",
    price: 108,
    cover: "http://127.0.0.1:3000/Asset/Cheese.png",
    synopsis: "A short parable about four characters in a maze who react very differently when their supply of cheese disappears, illustrating practical ways to adapt to sudden change."
  },
  "animalfarm": {
    title: "Animal Farm",
    author: "George Orwell",
    price: 154,
    cover: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg",
    synopsis: "Farm animals overthrow their human owner to build an equal society, only for the pigs to consolidate power and twist the original commandments into authoritarian rule."
  },
  "lordoftheflies": {
    title: "Lord of the Flies",
    author: "William Golding",
    price: 178,
    cover: "https://m.media-amazon.com/images/I/710kMF3SzEL.jpg",
    synopsis: "Stranded on an uninhabited island after a plane crash, a group of British schoolboys attempts self-governance before fear and savagery fracture their society."
  },
  "twistedlove": {
    title: "Twisted Love",
    author: "Ana Huang",
    price: 119,
    cover: "https://covers.openlibrary.org/b/isbn/9780349434278-L.jpg",
    synopsis: "Stoic businessman Alex Volkov agrees to watch over his best friend's sister, Ava Chen, testing both his guarded past and her defenses in a slow-burn romance."
  },
  "tokyozodiac": {
    title: "The Tokyo Zodiac Murders",
    author: "Soji Shimada",
    price: 105,
    cover: "https://cdn.gramedia.com/uploads/items/9789792285918_THE_TOKYO_ZODIAK_MURDER.jpg",
    synopsis: "Astrologer Kiyoshi Mitarai has one week to solve a decades-old Japanese locked-room case involving a bizarre manifesto and bodies buried by astrological design."
  },

  "odyssey": {
    title: "The Odyssey",
    author: "Homer",
    price: 171,
    cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1711957706i/1381.jpg",
    synopsis: "Ten years after the fall of Troy, Odysseus battles monsters, storms, and divine wrath on a perilous voyage home to Ithaca and his family."
  },
  "grimm": {
    title: "Grimm's Fairy Tales",
    author: "Brothers Grimm",
    price: 218,
    cover: "https://www.hachettebookgroup.com/wp-content/uploads/2026/11/9781454962076.jpg",
    synopsis: "Classic European folktales collected by Jacob and Wilhelm Grimm, blending moral warnings, dark twists, and enduring archetypes."
  },
  "davinci": {
    title: "The Da Vinci Code",
    author: "Dan Brown",
    price: 282,
    cover: "https://danbrown.com/wp-content/uploads/2024/10/Dan-Brown_DVCYA_book-cover.jpg",
    synopsis: "Symbologist Robert Langdon and cryptologist Sophie Neveu race across Paris and London decoding art clues and secret-society conspiracies after a Louvre murder."
  },
  "donquixote": {
    title: "Don Quixote",
    author: "Miguel de Cervantes",
    price: 135,
    cover: "https://cdn2.penguin.com.au/covers/original/9780099469698.jpg",
    synopsis: "An idealistic country gentleman sets out with his pragmatic squire Sancho Panza to revive chivalry, tilting at windmills and colliding with reality."
  },
  "alice": {
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    price: 281,
    cover: "https://www.booksfortopics.com/wp-content/uploads/alices-adventures-in-wonderland.jpg",
    synopsis: "Following a White Rabbit down a burrow, Alice navigates shifting sizes, wordplay, and surreal court politics in a dreamlike world."
  },
  "obsesi": {
    title: "Obsesi",
    author: "Lexie Xu",
    price: 89,
    cover: "https://cdn.gramedia.com/uploads/product-metas/ee65es3-b5.jpeg",
    synopsis: "The first book in Lexie Xu's Johan Series follows a group of high school students tangled in a dark obsession, secrets, and a dangerous mystery that forces them to question who they can trust."
  },
  "pengurusmos": {
    title: "Pengurus MOS Harus Mati",
    author: "Lexie Xu",
    price: 89,
    cover: "https://cdn.gramedia.com/uploads/product-metas/8oaruss0tz.jpeg",
    synopsis: "During school orientation, a chilling threat targets the student council committee members one by one, turning the usual hazing and rivalry into a deadly game of survival."
  },
  "permainanmaut": {
    title: "Permainan Maut",
    author: "Lexie Xu",
    price: 92,
    cover: "https://gpu.id/data-gpu/images/img-book/95167/625150012.jpg",
    synopsis: "Trapped in a twisted game orchestrated by an unseen mastermind, the characters must solve clues and outwit psychological traps before the stakes turn fatal."
  },
  "teror": {
    title: "Teror",
    author: "Lexie Xu",
    price: 95,
    cover: "https://cdn.gramedia.com/uploads/product-metas/n4rj8x87oe.jpg",
    synopsis: "As escalating acts of terror strike close to home, the surviving friends race to unmask the perpetrator behind the series of threats before anyone else gets hurt."
  },
  "richdad": {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 120,
    cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    synopsis: "Contrasting the financial mindsets of his own father and his best friend's wealthy father, Robert Kiyosaki breaks down assets versus liabilities, passive income, and why financial literacy matters."
  }
};
