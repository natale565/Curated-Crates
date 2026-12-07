import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useMutation } from '@apollo/client';
import {
  Alert,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { CHECKOUT } from '../utils/mutations';
import { useStoreContext } from '../utils/GlobalState';
import { REMOVE_FROM_CART, TOGGLE_CART } from '../utils/actions';
import { capitalize, formatPrice, idbPromise } from '../utils/helpers';
import Auth from '../utils/auth';

function CartLine({ item, onRemove }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 2 }}>
      <Box
        component="img"
        src={`/images/${item.image}`}
        alt=""
        sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
      />
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography fontWeight={600} noWrap>
          {item.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {capitalize(item.shippingFrequency)} · Qty {item.purchaseQuantity}
        </Typography>
      </Box>
      <Typography fontWeight={600}>{formatPrice(item.price * item.purchaseQuantity)}</Typography>
      <IconButton aria-label={`Remove ${item.name}`} size="small" onClick={() => onRemove(item)}>
        <DeleteOutlineIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}

CartLine.propTypes = {
  item: PropTypes.object.isRequired,
  onRemove: PropTypes.func.isRequired,
};

function CartDrawer() {
  const [{ cart, cartOpen }, dispatch] = useStoreContext();
  const [checkout, { data, loading, error }] = useMutation(CHECKOUT);
  const loggedIn = Auth.loggedIn();

  useEffect(() => {
    if (data?.checkout?.url) window.location.assign(data.checkout.url);
  }, [data]);

  const close = () => dispatch({ type: TOGGLE_CART });

  const removeItem = (item) => {
    dispatch({ type: REMOVE_FROM_CART, _id: item._id });
    idbPromise('cart', 'delete', item);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.purchaseQuantity, 0);

  const submitCheckout = () => {
    // Only send the fields the GraphQL input type accepts.
    const subscriptionBoxes = cart.map(
      ({ _id, name, description, price, shippingFrequency, items, image, purchaseQuantity }) => ({
        _id, name, description, price, shippingFrequency, items, image, purchaseQuantity,
      })
    );
    checkout({ variables: { subscriptionBoxes } });
  };

  return (
    <Drawer anchor="right" open={cartOpen} onClose={close} PaperProps={{ sx: { width: { xs: '100%', sm: 420 } } }}>
      <Stack sx={{ height: '100%' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2 }}>
          <Typography variant="h5" component="h2" sx={{ fontFamily: '"Fraunces", serif' }}>
            Your cart
          </Typography>
          <IconButton aria-label="Close cart" onClick={close}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <Divider />

        <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 3 }}>
          {cart.length ? (
            cart.map((item) => <CartLine key={item._id} item={item} onRemove={removeItem} />)
          ) : (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography fontWeight={600}>Your cart is empty</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Pick a box and a delivery frequency to get started.
              </Typography>
            </Box>
          )}
        </Box>

        {cart.length > 0 && (
          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider', bgcolor: 'background.default' }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
              <Typography fontWeight={600}>Total</Typography>
              <Typography fontWeight={700}>{formatPrice(total)}</Typography>
            </Stack>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                Checkout failed. Please try again.
              </Alert>
            )}
            {loggedIn ? (
              <Button variant="contained" size="large" fullWidth onClick={submitCheckout} disabled={loading}>
                {loading ? 'Redirecting…' : 'Checkout'}
              </Button>
            ) : (
              <Button component={RouterLink} to="/signin" onClick={close} variant="contained" size="large" fullWidth>
                Sign in to check out
              </Button>
            )}
          </Box>
        )}
      </Stack>
    </Drawer>
  );
}

export default CartDrawer;
