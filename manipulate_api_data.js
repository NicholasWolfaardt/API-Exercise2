const url = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Fetch all books and use filter() to keep only the Fantasy books
async function fetchBooks() {
  try {
    const res = await (await fetch(url)).json();
    return res.books
  } catch (e) {
    console.error(e);
  }
}

fetchBooks().then((books) => {
  fanatasyBooks = books.filter((book) => book.genre === "Fantasy")
  console.log("Fantasy Books: " )
});

// TODO: Use sort() to order the books by rating, highest first
fetchBooks().then((books) => {
  const sorted = books.sort((a, b) => b.rating - a.rating);
  console.log("Sorted Ratings: ", sorted)
});

// TODO: Use find() to get the first book published before 1950
fetchBooks().then((books) => {
  const oldBook = books.find((book) => book.year < 1950)
  console.log("Old Books: ", oldBook);
});

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
fetchBooks().then((books) => {
  const totalPages = books.reduce((total, book) => total + book.pages, 0)
  console.log("Average Pages: ", Math.round(((totalPages / books.length) * 10)/10))
});

// TODO: Fetch the authors and add an authorName property to each book using its authorId
async function fetchAuthors() {
  try {
    const res = await (await fetch(url)).json();
    return res.authors
  } catch (e) {
    console.error(e);
  }
}

fetchBooks().then((books) => {
  fetchAuthors().then((authors) => {
    books.forEach((book) => {
      const author = authors.find((author) => author.id === book.authorId);
      console.log(`${book.title} by: ${author.name}`)
    })
  })
})

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
fetchBooks().then((books) => {
fetchAuthors().then((authors) => {
  const author = authors.find((author) => author.id === 6)
  const theirBooks = books.filter((book) => book.authorId === author.id);
  console.log(`Books written by ${author.name}: `, theirBooks)
  })
})

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
async function fetchMemberLoans(params = {}) {
  const url = new URL("https://matthew-dean-brown.github.io/lifechoices_api/");
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) url.searchParams.set(key, value);
  });

  const res = await fetch(url);
  const data = await res.json();

  const memberId = Number(params.memberId);
  return memberId
    ? data.loans.filter((loan) => loan.memberId === memberId)
    : data.loans;
}

fetchMemberLoans({memberId: 1}).then((loans) => {
  console.log("Books Loaned: ", loans.length)
})