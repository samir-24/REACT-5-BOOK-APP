import './App.css'
import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import AddBook from './pages/AddBook'
import EditBook from './pages/EditBook'
import ViewBook from './pages/ViewBook'
import BookDetail from './pages/bookDetail'


function App() {

  // const [books, setBooks] = useState(
  //   [
  //     {
  //       b_id: 1,
  //       title: "Rakt Virakt",
  //       type: "History",
  //       author: "Kajal Oza Vaidya",
  //       price: 780,
  //       publisher: "India",
  //       imageUrl: "https://www.zenopus.in/uploads/books/Rakt%20Virakt_Mockup.png",
  //       description: "રક્ત વિરક્ત નવી ઈમોશનલ થ્રીલર નવલકથા - કાજલ ઓઝા વૈદ્ય -આપણે જેને વર્ષોથી મૃત્યુ પામેલી માનતા હોઈએ એવી કોઈ અંગત વ્યક્તિ જીવંત છે એવી ખબર પડે તો? જેને આપણે પળપળ યાદ કરીને જિંદગીના વર્ષો વિતાવ્યાં હોય, ક્ષણેક્ષણે જેની સ્મૃતિથી આપણી આંખો ભીંજાઈ હોય, "
  //     }
  //   ]
  // )

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("Books");

    if (savedBooks) {
      return JSON.parse(savedBooks);
    } else {
      return [
        {
          b_id: 1,
          title: "Rakt Viraktt",
          type: "History",
          author: "Kajal Oza Vaidya",
          price: 780,
          publisher: "India",
          imageUrl:
            "https://www.zenopus.in/uploads/books/Rakt%20Virakt_Mockup.png",
          description:
            "રક્ત વિરક્ત નવી ઈમોશનલ થ્રીલર નવલકથા..."
        }
      ];
    }
  });


  const addBook = (book) => {
    setBooks((prevBooks) => [...prevBooks, book]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter(book => book.b_id !== id));
  };

  useEffect(() => {
    localStorage.setItem("Books", JSON.stringify(books));
  }, [books]);

  const updateBook = (updatedBook) => {
    setBooks(
      books.map((book) =>
        book.b_id === updatedBook.b_id ? updatedBook : book
      )
    );
  };

  return (
    <>
      <Navigation />

      <Routes>

        <Route path="/" element={<Home books={books} />} />

        <Route
          path="/add"
          element={<AddBook addBook={addBook} books={books} />}
        />

        <Route path="/view/:id" element={<BookDetail books={books} />} />

        <Route
          path="/viewBook"
          element={<ViewBook books={books} deleteBook={deleteBook} />}
        />

        <Route
          path="/editBook/:id"
          element={<EditBook books={books} updateBook={updateBook} />}
        />

      </Routes>
    </>
  )
}

export default App
