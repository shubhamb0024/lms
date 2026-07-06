import { useState, useEffect } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';

const Dashboard = ({ setPage, userRole }) => {
  const [activeTab, setActiveTab] = useState('display');
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('title');

  const [books, setBooks] = useState([]);
  useEffect(() => {

    axios.get("http://localhost:5000/books")
    .then((res) => {
        setBooks(res.data);
    })
    .catch((err) => {
        console.log(err);
    });

}, []);
  // Dummy book data - 20 books
  // const [books, setBooks] = useState([
  //   { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'A classic novel about the American Dream', price: 12.99, status: 'Available', quantity: 5, category: 'Fiction', image: 'http://localhost:5000/uploads/img1.jpg' },
  //   { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'A powerful story of racial injustice', price: 14.99, status: 'Available', quantity: 3, category: 'Fiction', image: 'http://localhost:5000/uploads/img2.jpg' },
  //   { id: 3, title: '1984', author: 'George Orwell', description: 'A dystopian social science fiction novel', price: 11.99, status: 'Checked Out', quantity: 0, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img3.jpg' },
  //   { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', description: 'A romantic novel of manners', price: 13.99, status: 'Available', quantity: 7, category: 'Romance', image: 'http://localhost:5000/uploads/img4.jpg' },
  //   { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', description: 'A story of teenage rebellion', price: 10.99, status: 'Available', quantity: 4, category: 'Fiction', image: 'http://localhost:5000/uploads/img5.jpg' },
  //   { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien', description: 'A fantasy novel about a hobbit adventure', price: 15.99, status: 'Available', quantity: 6, category: 'Fantasy', image: 'http://localhost:5000/uploads/img6.jpg' },
  //   { id: 7, title: 'Fahrenheit 451', author: 'Ray Bradbury', description: 'A dystopian novel about censorship', price: 12.49, status: 'Checked Out', quantity: 0, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img7.jpg' },
  //   { id: 8, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', description: 'An epic high fantasy novel', price: 25.99, status: 'Available', quantity: 2, category: 'Fantasy', image: 'http://localhost:5000/uploads/img8.jpg' },
  //   { id: 9, title: 'Brave New World', author: 'Aldous Huxley', description: 'A dystopian novel about a futuristic society', price: 13.49, status: 'Available', quantity: 3, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img9.jpg' },
  //   { id: 10, title: 'The Alchemist', author: 'Paulo Coelho', description: 'A novel about following your dreams', price: 11.49, status: 'Available', quantity: 8, category: 'Fiction', image: 'http://localhost:5000/uploads/img10.jpg' },
  //   { id: 11, title: 'Harry Potter', author: 'J.K. Rowling', description: 'A fantasy novel about a young wizard', price: 18.99, status: 'Available', quantity: 10, category: 'Fantasy', image: 'http://localhost:5000/uploads/img12.jpg' },
  //   { id: 12, title: 'The Da Vinci Code', author: 'Dan Brown', description: 'A mystery thriller novel', price: 14.49, status: 'Checked Out', quantity: 0, category: 'Mystery', image: 'http://localhost:5000/uploads/img13.jpg' },
  //   { id: 13, title: 'The Hunger Games', author: 'Suzanne Collins', description: 'A dystopian adventure novel', price: 13.99, status: 'Available', quantity: 5, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img14.jpg' },
  //   { id: 14, title: 'The Kite Runner', author: 'Khaled Hosseini', description: 'A story of friendship and redemption', price: 12.99, status: 'Available', quantity: 4, category: 'Fiction', image: 'http://localhost:5000/uploads/img15.jpg' },
  //   { id: 15, title: 'Gone Girl', author: 'Gillian Flynn', description: 'A psychological thriller novel', price: 14.99, status: 'Available', quantity: 3, category: 'Mystery', image: 'http://localhost:5000/uploads/img16.jpg' },
  //   { id: 16, title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', description: 'A crime thriller novel', price: 15.99, status: 'Available', quantity: 2, category: 'Mystery', image: 'http://localhost:5000/uploads/img17.jpg' },
  //   { id: 17, title: 'The Fault in Our Stars', author: 'John Green', description: 'A romance novel about two teenagers', price: 11.99, status: 'Available', quantity: 6, category: 'Romance', image: 'http://localhost:5000/uploads/img18.jpg' },
  //   { id: 18, title: 'Divergent', author: 'Veronica Roth', description: 'A dystopian novel about a divided society', price: 13.49, status: 'Checked Out', quantity: 0, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img19.jpg' },
  //   { id: 19, title: 'The Book Thief', author: 'Markus Zusak', description: 'A historical fiction novel set in WWII', price: 14.49, status: 'Available', quantity: 4, category: 'Fiction', image: 'http://localhost:5000/uploads/img20.jpg' },
  //   { id: 20, title: 'The Maze Runner', author: 'James Dashner', description: 'A dystopian science fiction novel', price: 12.99, status: 'Available', quantity: 5, category: 'Science Fiction', image: 'http://localhost:5000/uploads/img11.jpg' },
  // ]);

  // Insert form state
  const [insertForm, setInsertForm] = useState({
    title: '',
    description: '',
    price: '',
    quantity: '',
    category: 'Fiction',
    image: null
  });

  // Update form state
  const [updateForm, setUpdateForm] = useState({
    id: '',
    title: '',
    description: '',
    price: '',
    quantity: '',
    category: 'Fiction',
    status: 'Available'
  });

  // Delete form state
  const [deleteId, setDeleteId] = useState('');

  // Filter and sort books
  const filteredBooks = books
    .filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           book.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'quantity') return b.quantity - a.quantity;
      return 0;
    });

  const handleBookClick = (e, book) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Book clicked:', book);
    setSelectedBook(book);
  };

  const handleInsertSubmit = async (e) => {
    e.preventDefault();
    
    if (userRole !== 'admin') {
      alert('You are not authorized to perform this action. Only admins can insert books.');
      return;
    }

    const formData = new FormData();
    formData.append('title', insertForm.title);
    formData.append('description', insertForm.description);
    formData.append('price', insertForm.price);
    formData.append('status', 'Available');
    formData.append('quantity', insertForm.quantity);
    formData.append('category', insertForm.category);
    if (insertForm.image) {
      formData.append('image', insertForm.image);
    }

    try {
      const res = await axios.post('http://localhost:5000/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true
      });
      alert(res.data);
      setInsertForm({ title: '', author: '', description: '', price: '', quantity: '', category: 'Fiction', image: '' });
      // Refresh books list
      const booksRes = await axios.get('http://localhost:5000/books');
      setBooks(booksRes.data);
    } catch (err) {
      console.log(err);
      alert('Failed to insert book');
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    
    if (userRole !== 'admin') {
      alert('You are not authorized to perform this action. Only admins can update books.');
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/books/${updateForm.id}`,
        {
          title: updateForm.title,
          description: updateForm.description,
          price: updateForm.price,
          quantity: updateForm.quantity,
          category: updateForm.category,
          status: updateForm.status
        },
        { withCredentials: true }
      );
      alert(res.data);
      setUpdateForm({ id: '', title: '', description: '', price: '', quantity: '', category: 'Fiction', status: 'Available' });
      // Refresh books list
      const booksRes = await axios.get('http://localhost:5000/books');
      setBooks(booksRes.data);
    } catch (err) {
      console.log(err);
      alert('Failed to update book');
    }
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    
    if (userRole !== 'admin') {
      alert('You are not authorized to perform this action. Only admins can delete books.');
      return;
    }

    try {
      const res = await axios.delete(
        `http://localhost:5000/books/${deleteId}`,
        { withCredentials: true }
      );
      alert(res.data);
      setDeleteId('');
      // Refresh books list
      const booksRes = await axios.get('http://localhost:5000/books');
      setBooks(booksRes.data);
    } catch (err) {
      console.log(err);
      alert('Failed to delete book');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/logout', {}, { withCredentials: true });
      setPage('login');
    } catch (err) {
      console.log(err);
      setPage('login');
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Library</h3>
          <p className="text-muted">Management System</p>
        </div>
        
        <nav className="sidebar-nav">
          <button
            className={`nav-btn ${activeTab === 'display' ? 'active' : ''}`}
            onClick={() => setActiveTab('display')}
          >
            <i className="bi bi-grid"></i>
            Display
          </button>
          <button
            className={`nav-btn ${activeTab === 'insert' ? 'active' : ''}`}
            onClick={() => setActiveTab('insert')}
          >
            <i className="bi bi-plus-circle"></i>
            Insert
          </button>
          <button
            className={`nav-btn ${activeTab === 'update' ? 'active' : ''}`}
            onClick={() => setActiveTab('update')}
          >
            <i className="bi bi-pencil-square"></i>
            Update
          </button>
          <button
            className={`nav-btn ${activeTab === 'delete' ? 'active' : ''}`}
            onClick={() => setActiveTab('delete')}
          >
            <i className="bi bi-trash"></i>
            Delete
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">
              <i className="bi bi-person-circle"></i>
            </div>
            <div className="user-info">
              <p className="user-name">User</p>
              <p className="user-role">{userRole || 'Student'}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right"></i>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`main-content ${selectedBook ? 'with-details' : ''}`}>
        {activeTab === 'display' && (
          <>
            <div className="content-header">
              <h2>Book Collection</h2>
              <div className="filters">
                <input
                  type="text"
                  className="form-control search-input"
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                  className="form-select category-select"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="Fiction">Fiction</option>
                  <option value="Self Help">Self Help</option>
                  <option value="Finance">Finance</option>
                  <option value="Programming">Programming</option>
                  <option value="Database">Database</option>
                  <option value="Operating System">Operating System</option>
                  <option value="Networking">Networking</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Algorithms">Algorithms</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Structures">Data Structures</option>
                </select>
                <select
                  className="form-select sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="title">Sort by Title</option>
                  <option value="price">Sort by Price</option>
                  <option value="quantity">Sort by Quantity</option>
                </select>
              </div>
            </div>

            <div className="books-grid">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  className={`book-card ${selectedBook?.id === book.id ? 'selected' : ''}`}
                  onClick={(e) => handleBookClick(e, book)}
                >
                  <div className="book-image">
                    <img src={book.image} alt={book.title} />
                  </div>
                  <div className="book-info">
                    <h5 className="book-title">{book.title}</h5>
                    <p className="book-category">{book.category}</p>
                    <span className={`book-status ${book.status === 'Available' ? 'available' : 'checked-out'}`}>
                      {book.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'insert' && (
          <div className="form-container">
            <h2>Insert New Book</h2>
            <form onSubmit={handleInsertSubmit} className="book-form">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={insertForm.title}
                  onChange={(e) => setInsertForm({ ...insertForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={insertForm.description}
                  onChange={(e) => setInsertForm({ ...insertForm, description: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={insertForm.price}
                  onChange={(e) => setInsertForm({ ...insertForm, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  value={insertForm.quantity}
                  onChange={(e) => setInsertForm({ ...insertForm, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  className="form-select"
                  value={insertForm.category}
                  onChange={(e) => setInsertForm({ ...insertForm, category: e.target.value })}
                >
                  <option value="Fiction">Fiction</option>
                  <option value="Self Help">Self Help</option>
                  <option value="Finance">Finance</option>
                  <option value="Programming">Programming</option>
                  <option value="Database">Database</option>
                  <option value="Operating System">Operating System</option>
                  <option value="Networking">Networking</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Algorithms">Algorithms</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Structures">Data Structures</option>
                </select>
              </div>
              <div className="form-group">
                <label>Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setInsertForm({ ...insertForm, image: e.target.files[0] })}
                  accept="image/*"
                />
              </div>
              <button type="submit" className="btn btn-primary submit-btn">
                Insert Book
              </button>
            </form>
          </div>
        )}

        {activeTab === 'update' && (
          <div className="form-container">
            <h2>Update Book</h2>
            <form onSubmit={handleUpdateSubmit} className="book-form">
              <div className="form-group">
                <label>Book ID</label>
                <input
                  type="number"
                  className="form-control"
                  value={updateForm.id}
                  onChange={(e) => setUpdateForm({ ...updateForm, id: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={updateForm.title}
                  onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={updateForm.description}
                  onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={updateForm.price}
                  onChange={(e) => setUpdateForm({ ...updateForm, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  value={updateForm.quantity}
                  onChange={(e) => setUpdateForm({ ...updateForm, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  className="form-select"
                  value={updateForm.category}
                  onChange={(e) => setUpdateForm({ ...updateForm, category: e.target.value })}
                >
                  <option value="Fiction">Fiction</option>
                  <option value="Self Help">Self Help</option>
                  <option value="Finance">Finance</option>
                  <option value="Programming">Programming</option>
                  <option value="Database">Database</option>
                  <option value="Operating System">Operating System</option>
                  <option value="Networking">Networking</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Algorithms">Algorithms</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Structures">Data Structures</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-select"
                  value={updateForm.status}
                  onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value })}
                >
                  <option value="Available">Available</option>
                  <option value="Checked Out">Checked Out</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">
                Update Book
              </button>
            </form>
          </div>
        )}

        {activeTab === 'delete' && (
          <div className="form-container">
            <h2>Delete Book</h2>
            <form onSubmit={handleDeleteSubmit} className="book-form">
              <div className="form-group">
                <label>Book ID</label>
                <input
                  type="number"
                  className="form-control"
                  value={deleteId}
                  onChange={(e) => setDeleteId(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-danger submit-btn">
                Delete Book
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Right Panel - Book Details */}
      {activeTab === 'display' && selectedBook && (
        <div className="book-details-panel">
          <div className="details-header">
            <h3>Book Details</h3>
            <button
              className="close-btn"
              onClick={() => setSelectedBook(null)}
            >
              <i className="bi bi-x"></i>
            </button>
          </div>
          <div className="details-content">
            <div className="details-image">
              <img 
                src={selectedBook.image || 'https://via.placeholder.com/300x400/93EDA3/333333?text=No+Image'} 
                alt={selectedBook.title || 'Book'} 
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x400/93EDA3/333333?text=No+Image';
                }}
              />
            </div>
            <div className="details-info">
              <h2>{selectedBook.title || 'Unknown Title'}</h2>
              <p className="category">{selectedBook.category || 'Unknown Category'}</p>
              <p className="description">{selectedBook.description || 'No description available'}</p>
              <div className="details-meta">
                <div className="meta-item">
                  <span className="meta-label">Price:</span>
                  <span className="meta-value">${selectedBook.price ? parseFloat(selectedBook.price).toFixed(2) : '0.00'}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Status:</span>
                  <span className={`meta-value ${selectedBook.status === 'Available' ? 'available' : 'checked-out'}`}>
                    {selectedBook.status || 'Unknown'}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Quantity:</span>
                  <span className="meta-value">{selectedBook.quantity || '0'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
