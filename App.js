import logo from './logo.svg';
import './App.css';
import Register from './ControlledComp/Register';
import RefDemo from './ControlledComp/RefDemo';
import Signup from './ControlledComp/Signup';

function App() {
  return (
    <div className="App">
     <h1>Form Application</h1>
     <Register></Register>
    <RefDemo></RefDemo>
    <Signup></Signup>
    </div>
  );
}

export default App;
