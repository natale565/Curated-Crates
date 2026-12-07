import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import { useStoreContext } from '../utils/GlobalState';
import { ADD_TO_CART, UPDATE_CART_QUANTITY } from '../utils/actions';
import { formatPrice, idbPromise } from '../utils/helpers';

const SHIPPING_OPTIONS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
];

function ProductCard({ box }) {
  const [{ cart }, dispatch] = useStoreContext();
  const [frequency, setFrequency] = useState('');
  const { _id, name, image, description, items = [], price } = box;

  const addToCart = () => {
    const existing = cart.find((item) => item._id === _id);

    if (existing) {
      const purchaseQuantity = Number(existing.purchaseQuantity) + 1;
      dispatch({ type: UPDATE_CART_QUANTITY, _id, purchaseQuantity, shippingFrequency: frequency });
      idbPromise('cart', 'put', { ...existing, purchaseQuantity, shippingFrequency: frequency });
    } else {
      const item = { ...box, shippingFrequency: frequency, purchaseQuantity: 1 };
      dispatch({ type: ADD_TO_CART, subscriptionBox: item });
      idbPromise('cart', 'put', item);
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': { boxShadow: '0 12px 32px rgba(31,36,33,0.10)', transform: 'translateY(-2px)' },
      }}
    >
      <CardMedia component="img" image={`/images/${image}`} alt={name} sx={{ aspectRatio: '4 / 3' }} />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 2, p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={2}>
          <Typography variant="h6" component="h3">
            {name}
          </Typography>
          <Typography variant="h6" component="p" color="secondary.main" sx={{ whiteSpace: 'nowrap' }}>
            {formatPrice(price)}
          </Typography>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>

        {items.length > 0 && (
          <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1}>
            {items.map((item) => (
              <Chip key={item} label={item} size="small" variant="outlined" />
            ))}
          </Stack>
        )}

        <Stack spacing={1.5} sx={{ mt: 'auto' }}>
          <FormControl size="small" fullWidth>
            <InputLabel id={`freq-${_id}`}>Delivery frequency</InputLabel>
            <Select
              labelId={`freq-${_id}`}
              label="Delivery frequency"
              value={frequency}
              onChange={(event) => setFrequency(event.target.value)}
            >
              {SHIPPING_OPTIONS.map(({ value, label }) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button variant="contained" size="large" onClick={addToCart} disabled={!frequency} fullWidth>
            {frequency ? 'Add to cart' : 'Choose a frequency'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

ProductCard.propTypes = {
  box: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    image: PropTypes.string,
    description: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.string),
    price: PropTypes.number,
  }).isRequired,
};

export default ProductCard;
