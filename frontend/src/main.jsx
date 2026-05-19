import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'react-multi-carousel/lib/styles.css';
import { RouterProvider } from 'react-router-dom';
import Main from './components/layout/Main.jsx';
import { Provider } from 'react-redux';
import store from './components/Store/Store.jsx';
import router from './router/router.jsx';





createRoot(document.getElementById('root')).render(
 
    <Provider store={store} >
      <RouterProvider router={router}>
        {/* <Navigation/> */}
        <Main />
      </RouterProvider>
    </Provider>
  
)
