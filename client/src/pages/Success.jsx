import { useEffect, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { Button, Container, Stack, Typography } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { ADD_ORDER } from '../utils/mutations';
import { QUERY_USER } from '../utils/queries';
import { useStoreContext } from '../utils/GlobalState';
import { CLEAR_CART } from '../utils/actions';
import { idbPromise } from '../utils/helpers';

/** Stripe redirects here after payment. Save the cart as an order, then empty it. */
function Success() {
  const [, dispatch] = useStoreContext();
  const [addOrder] = useMutation(ADD_ORDER, { refetchQueries: [{ query: QUERY_USER }] });
  const saved = useRef(false);

  useEffect(() => {
    if (saved.current) return;
    saved.current = true;

    (async () => {
      const cart = await idbPromise('cart', 'get');
      if (!cart.length) return;

      await addOrder({ variables: { subscriptionBoxes: cart.map((item) => item._id) } });
      await Promise.all(cart.map((item) => idbPromise('cart', 'delete', item)));
      dispatch({ type: CLEAR_CART });
    })().catch((err) => console.error('Could not save order', err));
  }, [addOrder, dispatch]);

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, md: 14 }, textAlign: 'center' }}>
      <CheckCircleOutlineIcon color="success" sx={{ fontSize: 64 }} />
      <Typography variant="h3" component="h1" sx={{ mt: 2 }}>
        Thank you for your order!
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 2, fontSize: '1.1rem' }}>
        Your first crate is on its way. You can manage your subscriptions from your dashboard at any time.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
        <Button component={RouterLink} to="/dash" variant="contained" size="large">
          View my orders
        </Button>
        <Button component={RouterLink} to="/" variant="outlined" size="large">
          Keep shopping
        </Button>
      </Stack>
    </Container>
  );
}

export default Success;
