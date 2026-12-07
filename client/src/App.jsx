import { useEffect } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import client from './utils/apollo';
import { StoreProvider, useStoreContext } from './utils/GlobalState';
import { ADD_MULTIPLE_TO_CART } from './utils/actions';
import { idbPromise } from './utils/helpers';

/** Restores the saved cart from IndexedDB once on load, so the badge count is right immediately. */
function CartHydrator() {
  const [, dispatch] = useStoreContext();
  useEffect(() => {
    idbPromise('cart', 'get')
      .then((items) => dispatch({ type: ADD_MULTIPLE_TO_CART, subscriptionBoxes: items }))
      .catch(() => {});
  }, [dispatch]);
  return null;
}

function App() {
  return (
    <ApolloProvider client={client}>
      <StoreProvider>
        <CartHydrator />
        <ScrollRestoration />
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Outlet />
          </Box>
          <Footer />
        </Box>
        <CartDrawer />
      </StoreProvider>
    </ApolloProvider>
  );
}

export default App;
