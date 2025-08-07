// firestore-seeder/seedBooks.js

require('dotenv').config(); // Load environment variables
const admin = require('firebase-admin'); // Import Firebase Admin SDK

// --- Initialize Firebase Admin SDK ---
// Path to your downloaded service account key
const serviceAccount = require(process.env.FIREBASE_SERVICE_ACCOUNT_KEY_PATH);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore(); // Get Firestore instance
const booksCollectionRef = db.collection('books'); // Reference to your books collection

const booksData = [
    // --- Sci-Fi & Fantasy ---
    { title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", description: "Epic saga of desert power and prophecy.", coverImageUrl: "https://images.gr-assets.com/books/1487620610l/234225.jpg", pdfUrl: "https://example.com/dune.pdf", isExclusive: true, price: 12.99, publishedYear: 1965 },
    { title: "1984", author: "George Orwell", genre: "Dystopian", description: "A classic dystopian social science fiction novel.", coverImageUrl: "https://images.gr-assets.com/books/1532714506l/40961427.jpg", pdfUrl: "https://example.com/1984.pdf", isExclusive: false, price: 0, publishedYear: 1949 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", description: "Bilbo Baggins' unexpected journey.", coverImageUrl: "https://images.gr-assets.com/books/1546071216l/5907.jpg", pdfUrl: "https://example.com/thehobbit.pdf", isExclusive: false, price: 0, publishedYear: 1937 },
    { title: "Foundation", author: "Isaac Asimov", genre: "Sci-Fi", description: "The collapse of a galactic empire, predicted by psychohistory.", coverImageUrl: "https://images.gr-assets.com/books/1393666295l/40798.jpg", pdfUrl: "https://example.com/foundation.pdf", isExclusive: true, price: 9.99, publishedYear: 1951 },
    { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian", description: "A society where citizens are engineered into an intelligence-based social hierarchy.", coverImageUrl: "https://images.gr-assets.com/books/1575551807l/5129.jpg", pdfUrl: "https://example.com/bravenewworld.pdf", isExclusive: false, price: 0, publishedYear: 1932 },
    { title: "The Name of the Wind", author: "Patrick Rothfuss", genre: "Fantasy", description: "The first book in The Kingkiller Chronicle.", coverImageUrl: "https://images.gr-assets.com/books/1454536301l/186074.jpg", pdfUrl: "https://example.com/wind.pdf", isExclusive: true, price: 14.50, publishedYear: 2007 },
    { title: "Neuromancer", author: "William Gibson", genre: "Cyberpunk", description: "The classic cyberpunk novel.", coverImageUrl: "https://images.gr-assets.com/books/1557022589l/22328.jpg", pdfUrl: "https://example.com/neuromancer.pdf", isExclusive: true, price: 11.25, publishedYear: 1984 },
    { title: "The Martian", author: "Andy Weir", genre: "Sci-Fi", description: "An astronaut is stranded on Mars.", coverImageUrl: "https://images.gr-assets.com/books/1429428564l/18007564.jpg", pdfUrl: "https://example.com/themartian.pdf", isExclusive: false, price: 0, publishedYear: 2011 },
    { title: "American Gods", author: "Neil Gaiman", genre: "Fantasy", description: "Old Gods clash with New Gods in America.", coverImageUrl: "https://images.gr-assets.com/books/1359050519l/4407.jpg", pdfUrl: "https://example.com/americangods.pdf", isExclusive: true, price: 10.50, publishedYear: 2001 },
    { title: "Hyperion", author: "Dan Simmons", genre: "Sci-Fi", description: "A group of pilgrims journey to the planet Hyperion.", coverImageUrl: "https://images.gr-assets.com/books/1398858340l/77566.jpg", pdfUrl: "https://example.com/hyperion.pdf", isExclusive: true, price: 13.75, publishedYear: 1989 },

    // --- Thriller & Mystery ---
    { title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", description: "A shocking psychological thriller.", coverImageUrl: "https://images.gr-assets.com/books/1533139268l/40097951.jpg", pdfUrl: "https://example.com/silentpatient.pdf", isExclusive: false, price: 0, publishedYear: 2019 },
    { title: "Gone Girl", author: "Gillian Flynn", genre: "Thriller", description: "A wife disappears on her fifth wedding anniversary.", coverImageUrl: "https://images.gr-assets.com/books/1339660367l/19288043.jpg", pdfUrl: "https://example.com/gonegirl.pdf", isExclusive: true, price: 8.99, publishedYear: 2012 },
    { title: "The Guest List", author: "Lucy Fokley", genre: "Mystery", description: "A wedding on a remote island, a killer among the guests.", coverImageUrl: "https://images.gr-assets.com/books/1587829767l/51950275.jpg", pdfUrl: "https://example.com/guestlist.pdf", isExclusive: false, price: 0, publishedYear: 2020 },
    { title: "The Da Vinci Code", author: "Dan Brown", genre: "Mystery", description: "A murder in the Louvre, a hidden secret.", coverImageUrl: "https://images.gr-assets.com/books/1577713481l/968.jpg", pdfUrl: "https://example.com/davincicode.pdf", isExclusive: true, price: 9.50, publishedYear: 2003 },
    { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", genre: "Thriller", description: "A journalist and a hacker investigate a disappearance.", coverImageUrl: "https://images.gr-assets.com/books/1592398516l/2429135.jpg", pdfUrl: "https://example.com/dragontattoo.pdf", isExclusive: false, price: 0, publishedYear: 2005 },

    // --- Romance ---
    { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", description: "A classic novel of manners, marriage, and morality.", coverImageUrl: "https://images.gr-assets.com/books/1320399351l/16281.jpg", pdfUrl: "https://example.com/prideprejudice.pdf", isExclusive: false, price: 0, publishedYear: 1813 },
    { title: "The Notebook", author: "Nicholas Sparks", genre: "Romance", description: "A timeless love story.", coverImageUrl: "https://images.gr-assets.com/books/1327179040l/90001.jpg", pdfUrl: "https://example.com/notebook.pdf", isExclusive: true, price: 7.99, publishedYear: 1996 },
    { title: "Red, White & Royal Blue", author: "Casey McQuiston", genre: "Romance", description: "The First Son of the United States and a British prince fall in love.", coverImageUrl: "https://images.gr-assets.com/books/1544415802l/50426987.jpg", pdfUrl: "https://example.com/redwhite.pdf", isExclusive: false, price: 0, publishedYear: 2019 },

    // --- History & Biography ---
    { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", genre: "History", description: "Explores the course of human history from the Stone Age to the 21st century.", coverImageUrl: "https://images.gr-assets.com/books/1420580581l/23692271.jpg", pdfUrl: "https://example.com/sapiens.pdf", isExclusive: true, price: 15.00, publishedYear: 2011 },
    { title: "The Diary of a Young Girl", author: "Anne Frank", genre: "Biography", description: "The personal diary of a young girl during the Holocaust.", coverImageUrl: "https://images.gr-assets.com/books/1587391740l/48855.jpg", pdfUrl: "https://example.com/annefrank.pdf", isExclusive: false, price: 0, publishedYear: 1947 },
    { title: "Becoming", author: "Michelle Obama", genre: "Biography", description: "A memoir by former First Lady of the United States Michelle Obama.", coverImageUrl: "https://images.gr-assets.com/books/1529883584l/38746485.jpg", pdfUrl: "https://example.com/becoming.pdf", isExclusive: true, price: 18.75, publishedYear: 2018 },

    // --- Children's & Young Adult ---
    { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", description: "The first book in the Harry Potter series.", coverImageUrl: "https://images.gr-assets.com/books/1474154022l/3.jpg", pdfUrl: "https://example.com/harrypotter1.pdf", isExclusive: false, price: 0, publishedYear: 1997 },
    { title: "The Hunger Games", author: "Suzanne Collins", genre: "Young Adult", description: "In a dystopian future, teens fight to the death on live television.", coverImageUrl: "https://images.gr-assets.com/books/1586722972l/2767052.jpg", pdfUrl: "https://example.com/hungergames.pdf", isExclusive: true, price: 9.25, publishedYear: 2008 },
    { title: "Charlotte's Web", author: "E.B. White", genre: "Children's", description: "A pig, a spider, and a little girl become friends.", coverImageUrl: "https://images.gr-assets.com/books/1584949514l/24178.jpg", pdfUrl: "https://example.com/charlottesweb.pdf", isExclusive: false, price: 0, publishedYear: 1952 },

    // --- Self-Help & Non-Fiction ---
    { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", description: "An easy & proven way to build good habits & break bad ones.", coverImageUrl: "https://images.gr-assets.com/books/1535115320l/40579297.jpg", pdfUrl: "https://example.com/atomichabits.pdf", isExclusive: true, price: 16.99, publishedYear: 2018 },
    { title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", genre: "Self-Help", description: "A holistic, integrated, principle-centered approach for solving personal and professional problems.", coverImageUrl: "https://images.gr-assets.com/books/1421915018l/59403.jpg", pdfUrl: "https://example.com/7habits.pdf", isExclusive: false, price: 0, publishedYear: 1989 },
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Psychology", description: "Explores the two systems that drive the way we think.", coverImageUrl: "https://images.gr-assets.com/books/1426462719l/11874057.jpg", pdfUrl: "https://example.com/thinking.pdf", isExclusive: true, price: 14.00, publishedYear: 2011 },

    // --- Classics ---
    { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", description: "A lawyer defends a black man accused of rape in the deep South.", coverImageUrl: "https://images.gr-assets.com/books/1553383690l/2657.jpg", pdfUrl: "https://example.com/mockingbird.pdf", isExclusive: false, price: 0, publishedYear: 1960 },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", description: "A tale of the Jazz Age, wealth, and unrequited love.", coverImageUrl: "https://images.gr-assets.com/books/1490528560l/4678.jpg", pdfUrl: "https://example.com/gatsby.pdf", isExclusive: false, price: 0, publishedYear: 1925 },
    { title: "Moby Dick", author: "Herman Melville", genre: "Classic", description: "A whaling ship captain's obsessive quest for revenge on a white whale.", coverImageUrl: "https://images.gr-assets.com/books/1327931758l/15374.jpg", pdfUrl: "https://example.com/mobydick.pdf", isExclusive: true, price: 6.99, publishedYear: 1851 },

    // --- Business & Economics ---
    { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", genre: "Finance", description: "What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not!", coverImageUrl: "https://images.gr-assets.com/books/1453215895l/63897.jpg", pdfUrl: "https://example.com/richdad.pdf", isExclusive: true, price: 10.00, publishedYear: 1997 },
    { title: "The Lean Startup", author: "Eric Ries", genre: "Business", description: "How Today's Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses.", coverImageUrl: "https://images.gr-assets.com/books/1352460290l/10127027.jpg", pdfUrl: "https://example.com/leanstartup.pdf", isExclusive: true, price: 13.50, publishedYear: 2011 },

    // --- More Sci-Fi/Fantasy ---
    { title: "Project Hail Mary", author: "Andy Weir", genre: "Sci-Fi", description: "An astronaut wakes up with amnesia on a mission to save humanity.", coverImageUrl: "https://images.gr-assets.com/books/1603901474l/54493401.jpg", pdfUrl: "https://example.com/hailmary.pdf", isExclusive: false, price: 0, publishedYear: 2021 },
    { title: "Ready Player One", author: "Ernest Cline", genre: "Sci-Fi", description: "A virtual reality treasure hunt.", coverImageUrl: "https://images.gr-assets.com/books/1500859424l/9969571.jpg", pdfUrl: "https://example.com/readyplayerone.pdf", isExclusive: true, price: 9.75, publishedYear: 2011 },
    { title: "The Priory of the Orange Tree", author: "Samantha Shannon", genre: "Fantasy", description: "A world divided, a dragon slayer, and a queen without an heir.", coverImageUrl: "https://images.gr-assets.com/books/1529188046l/40288015.jpg", pdfUrl: "https://example.com/priory.pdf", isExclusive: true, price: 17.50, publishedYear: 2019 },
    { title: "Circe", author: "Madeline Miller", genre: "Mythology", description: "The goddess Circe's exile and self-discovery.", coverImageUrl: "https://images.gr-assets.com/books/1517436067l/35959740.jpg", pdfUrl: "https://example.com/circe.pdf", isExclusive: false, price: 0, publishedYear: 2018 },
    { title: "The Blade Itself", author: "Joe Abercrombie", genre: "Dark Fantasy", description: "The first law trilogy begins.", coverImageUrl: "https://images.gr-assets.com/books/1327867204l/589066.jpg", pdfUrl: "https://example.com/bladeitself.pdf", isExclusive: true, price: 11.99, publishedYear: 2006 },

    // --- Historical Fiction ---
    { title: "The Nightingale", author: "Kristin Hannah", genre: "Historical Fiction", description: "Two sisters struggle to survive in Nazi-occupied France.", coverImageUrl: "https://images.gr-assets.com/books/1410978972l/21853621.jpg", pdfUrl: "https://example.com/nightingale.pdf", isExclusive: false, price: 0, publishedYear: 2015 },
    { title: "Hamnet", author: "Maggie O'Farrell", genre: "Historical Fiction", description: "A fictional account of Shakespeare's family life.", coverImageUrl: "https://images.gr-assets.com/books/1572973752l/43819544.jpg", pdfUrl: "https://example.com/hamnet.pdf", isExclusive: true, price: 10.99, publishedYear: 2020 },

    // --- Literary Fiction ---
    { title: "Where the Crawdads Sing", author: "Delia Owens", genre: "Literary Fiction", description: "A young girl growing up in the marshes of North Carolina.", coverImageUrl: "https://images.gr-assets.com/books/1524737775l/36809135.jpg", pdfUrl: "https://example.com/crawdads.pdf", isExclusive: true, price: 12.00, publishedYear: 2018 },
    { title: "The Lincoln Highway", author: "Amor Towles", genre: "Literary Fiction", description: "Four young men escape a juvenile work farm in 1954.", coverImageUrl: "https://images.gr-assets.com/books/1614716752l/55490715.jpg", pdfUrl: "https://example.com/lincolnhighway.pdf", isExclusive: true, price: 14.99, publishedYear: 2021 },

    // --- More Thriller/Mystery ---
    { title: "The Guest", author: "B.A. Paris", genre: "Thriller", description: "A chilling new psychological thriller.", coverImageUrl: "https://images.gr-assets.com/books/1672803657l/61882068.jpg", pdfUrl: "https://example.com/theguest.pdhttps://firebasestorage.googleapis.com/v0/b/bookcore-library.firebasestorage.app/o/book_pdfs%2FDownload%20(PDF)%20-%20The%20Guest%20Author%20_%20B.A.%20Paris%20_%20GM%20Binder.pdf?alt=media&token=76cf9873-9da5-4fc9-bf05-6afc2e7d7c94", isExclusive: false, price: 0, publishedYear: 2023 },
    { title: "The Maid", author: "Nita Prose", genre: "Mystery", description: "A charming and eccentric maid is caught in a murder mystery.", coverImageUrl: "https://images.gr-assets.com/books/1630489505l/55960000.jpg", pdfUrl: "https://example.com/themaid.pdf", isExclusive: true, price: 11.50, publishedYear: 2022 },

    // --- Young Adult Fantasy ---
    { title: "A Court of Thorns and Roses", author: "Sarah J. Maas", genre: "Young Adult Fantasy", description: "A huntress is dragged into a magical land after killing a fae.", coverImageUrl: "https://images.gr-assets.com/books/1653158042l/50659455.jpg", pdfUrl: "https://example.com/acotar.pdf", isExclusive: true, price: 10.99, publishedYear: 2015 },
    { title: "Shadow and Bone", author: "Leigh Bardugo", genre: "Young Adult Fantasy", description: "A mapmaker discovers a power that could free her country.", coverImageUrl: "https://images.gr-assets.com/books/1484411162l/10194157.jpg", pdfUrl: "https://example.com/shadowbone.pdf", isExclusive: false, price: 0, publishedYear: 2012 },

    // --- Classic Literature ---
    { title: "Jane Eyre", author: "Charlotte Brontë", genre: "Classic", description: "A classic gothic novel about a governess in a mysterious household.", coverImageUrl: "https://images.gr-assets.com/books/1557371510l/10210.jpg", pdfUrl: "https://example.com/janeeyre.pdf", isExclusive: false, price: 0, publishedYear: 1847 },
    { title: "Wuthering Heights", author: "Emily Brontë", genre: "Classic", description: "A passionate and haunting tale of love and revenge on the Yorkshire moors.", coverImageUrl: "https://images.gr-assets.com/books/1388279435l/6185.jpg", pdfUrl: "https://example.com/wuthering.pdf", isExclusive: false, price: 0, publishedYear: 1847 },

    // --- Science Fiction Classics ---
    { title: "Dune Messiah", author: "Frank Herbert", genre: "Sci-Fi", description: "The second novel in the Dune series.", coverImageUrl: "https://images.gr-assets.com/books/1393666324l/106759.jpg", pdfUrl: "https://example.com/dunemessiah.pdf", isExclusive: true, price: 10.99, publishedYear: 1969 },
    { title: "Children of Dune", author: "Frank Herbert", genre: "Sci-Fi", description: "The third novel in the Dune series.", coverImageUrl: "https://images.gr-assets.com/books/1393666329l/106758.jpg", pdfUrl: "https://example.com/childrenofdune.pdf", isExclusive: true, price: 10.99, publishedYear: 1976 },
    { title: "God Emperor of Dune", author: "Frank Herbert", genre: "Sci-Fi", description: "The fourth novel in the Dune series.", coverImageUrl: "https://images.gr-assets.com/books/1393666332l/106757.jpg", pdfUrl: "https://example.com/godemperorofdune.pdf", isExclusive: true, price: 10.99, publishedYear: 1981 },
    { title: "Heretics of Dune", author: "Frank Herbert", genre: "Sci-Fi", description: "The fifth novel in the Dune series.", coverImageUrl: "https://images.gr-assets.com/books/1393666335l/106756.jpg", pdfUrl: "https://example.com/hereticsofdune.pdf", isExclusive: true, price: 10.99, publishedYear: 1984 },
    { title: "Chapterhouse: Dune", author: "Frank Herbert", genre: "Sci-Fi", description: "The sixth and final novel in the original Dune series.", coverImageUrl: "https://images.gr-assets.com/books/1393666339l/106755.jpg", pdfUrl: "https://example.com/chapterhouse.pdf", isExclusive: true, price: 10.99, publishedYear: 1985 },
    { title: "2001: A Space Odyssey", author: "Arthur C. Clarke", genre: "Sci-Fi", description: "Humanity's first encounter with extraterrestrial intelligence.", coverImageUrl: "https://images.gr-assets.com/books/1371661605l/70651.jpg", pdfUrl: "https://example.com/2001.pdf", isExclusive: false, price: 0, publishedYear: 1968 },
    { title: "Childhood's End", author: "Arthur C. Clarke", genre: "Sci-Fi", description: "Humanity's golden age under alien overlords.", coverImageUrl: "https://images.gr-assets.com/books/1423403167l/41450.jpg", pdfUrl: "https://example.com/childhoodsend.pdf", isExclusive: false, price: 0, publishedYear: 1953 },
    { title: "Rendezvous with Rama", author: "Arthur C. Clarke", genre: "Sci-Fi", description: "Humanity discovers a massive alien spacecraft entering the solar system.", coverImageUrl: "https://images.gr-assets.com/books/1347076294l/112558.jpg", pdfUrl: "https://example.com/rendezvous.pdf", isExclusive: true, price: 8.99, publishedYear: 1973 },

    // --- Contemporary Fiction ---
    { title: "Eleanor Oliphant Is Completely Fine", author: "Gail Honeyman", genre: "Contemporary Fiction", description: "A socially awkward woman learns to navigate the world.", coverImageUrl: "https://images.gr-assets.com/books/1529731693l/35349886.jpg", pdfUrl: "https://example.com/eleanor.pdf", isExclusive: false, price: 0, publishedYear: 2017 },
    { title: "The Midnight Library", author: "Matt Haig", genre: "Fantasy", description: "Nora Seed gets a chance to live as many different versions of herself.", coverImageUrl: "https://images.gr-assets.com/books/1602190253l/52578297.jpg", pdfUrl: "https://example.com/midnightlibrary.pdf", isExclusive: false, price: 0, publishedYear: 2020 },
    { title: "Where the Forest Meets the Stars", author: "Glendy Vanderah", genre: "Contemporary Fiction", description: "A mysterious girl appears in the woods, changing a scientist's life.", coverImageUrl: "https://images.gr-assets.com/books/1536693998l/41885429.jpg", pdfUrl: "https://example.com/foreststars.pdf", isExclusive: true, price: 11.00, publishedYear: 2019 },

    // --- Kids & Young Adult (More) ---
    { title: "Percy Jackson & The Lightning Thief", author: "Rick Riordan", genre: "Young Adult Fantasy", description: "A boy discovers he's a demigod.", coverImageUrl: "https://images.gr-assets.com/books/1484411162l/10194157.jpg", pdfUrl: "https://example.com/percy1.pdf", isExclusive: false, price: 0, publishedYear: 2005 },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis", genre: "Children's Fantasy", description: "Children discover the magical land of Narnia.", coverImageUrl: "https://images.gr-assets.com/books/1353140882l/437937.jpg", pdfUrl: "https://example.com/narnia1.pdf", isExclusive: false, price: 0, publishedYear: 1950 },
    { title: "Matilda", author: "Roald Dahl", genre: "Children's", description: "A gifted little girl with a cruel family and headmistress.", coverImageUrl: "https://images.gr-assets.com/books/1410887707l/39988.jpg", pdfUrl: "https://example.com/matilda.pdf", isExclusive: false, price: 0, publishedYear: 1988 },

    // --- Non-Fiction (More) ---
    { title: "Educated", author: "Tara Westover", genre: "Memoir", description: "A young woman's journey from a rural Idaho upbringing to Cambridge University.", coverImageUrl: "https://images.gr-assets.com/books/1505963231l/35655184.jpg", pdfUrl: "https://example.com/educated.pdf", isExclusive: true, price: 17.99, publishedYear: 2018 },
    { title: "Becoming Steve Jobs", author: "Brent Schlender", genre: "Biography", description: "The true story of Steve Jobs's career through his wilderness years to his return to Apple.", coverImageUrl: "https://images.gr-assets.com/books/1425686005l/23512965.jpg", pdfUrl: "https://example.com/stevejobs.pdf", isExclusive: true, price: 16.00, publishedYear: 2015 },

    // --- Short Stories ---
    { title: "Tenth of December", author: "George Saunders", genre: "Short Stories", description: "A collection of short stories exploring the moral quandaries of modern life.", coverImageUrl: "https://images.gr-assets.com/books/1344400767l/13642392.jpg", pdfUrl: "https://example.com/tenthdecember.pdf", isExclusive: true, price: 10.50, publishedYear: 2013 },

    // --- Poetry ---
    { title: "Milk and Honey", author: "Rupi Kaur", genre: "Poetry", description: "A collection of poetry and prose about survival, abuse, love, loss, and femininity.", coverImageUrl: "https://images.gr-assets.com/books/1447954972l/23594925.jpg", pdfUrl: "https://example.com/milkandhoney.pdf", isExclusive: false, price: 0, publishedYear: 2014 },
];


async function seedBooks() {
    console.log("Starting book seeding script...");
    let booksAdded = 0;
    try {
        // Optional: Clear existing books collection before seeding
        // console.log("Clearing existing books collection...");
        // const existingBooksSnapshot = await booksCollectionRef.get();
        // const batch = db.batch();
        // existingBooksSnapshot.docs.forEach(doc => {
        //     batch.delete(doc.ref);
        // });
        // await batch.commit();
        // console.log("Existing books cleared.");

        for (const book of booksData) {
            await booksCollectionRef.add({
                ...book,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            });
            booksAdded++;
            console.log(`Added: ${book.title}`);
        }
        console.log(`Successfully added ${booksAdded} books to Firestore.`);
    } catch (error) {
        console.error("Error seeding books:", error);
    } finally {
        // If you're running this script directly, exit the process.
        // If it's part of a larger application, don't exit.
        process.exit(0);
    }
}

seedBooks();