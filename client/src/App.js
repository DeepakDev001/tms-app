import './style/App.css';
import { BrowserRouter } from 'react-router';
import AllRoutes from './feture-module/router/router';
import store from './core/data/redux/store';
import { Provider } from 'react-redux';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

console.log( store.getState() );

function App() {
  return (
    <div className="App_Box">
      <ToastContainer
        position="top-right"
        autoClose={ 3000 }
        hideProgressBar={ false }
        newestOnTop={ false }
        closeOnClick
        rtl={ false }
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <Provider store={ store }>
        <BrowserRouter >
          <AllRoutes />
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
