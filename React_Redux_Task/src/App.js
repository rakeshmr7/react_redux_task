import logo from './logo.svg';
import './App.css';
import Book from './Book';
import Movie from './Movie';

function App() {
  return (
    <div className="container">

      <div className="box">
        <Movie />
      </div>

      <div className="box">
        <Book />
      </div>
    </div>
  );
}

export default App;
