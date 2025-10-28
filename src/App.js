import './styles.css';
import Header from './components/Header';
import HelloUser from './components/HelloUser';
import Cards from './components/Cards';
function App() {
  return (
      <div className="App">
        <Header />
        <div className='container'>
          <HelloUser/>
          <Cards />
        </div>
      </div>
  );
}

export default App;
