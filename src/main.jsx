import Home from "./Home.jsx";
import Browse from "./Browse.jsx";
import Saved from "./Saved";
import View from "./View";
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css';
import { store } from './app/store.js';
import { Provider } from 'react-redux';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Home,
  },
  {
    path: "/browse",
    Component:Browse,
  },
  {
    path:"/saved",
    Component:Saved,
  },
  {
    path:"/saved/:id",
    Component:View,
  },
]);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)