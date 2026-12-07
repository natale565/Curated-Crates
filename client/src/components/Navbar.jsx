import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useStoreContext } from '../utils/GlobalState';
import { TOGGLE_CART } from '../utils/actions';
import Auth from '../utils/auth';

const navLinkSx = {
  color: 'text.secondary',
  borderRadius: 999,
  '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
  '&.active': { color: 'text.primary' },
};

function Navbar() {
  const [state, dispatch] = useStoreContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const loggedIn = Auth.loggedIn();

  const links = [
    { to: '/', label: 'Shop', end: true },
    { to: '/howitworks', label: 'How it works' },
    ...(loggedIn ? [{ to: '/dash', label: 'My orders' }] : []),
  ];

  const cartCount = state.cart.reduce((sum, item) => sum + (item.purchaseQuantity || 1), 0);

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: 'rgba(247, 243, 236, 0.85)',
        backdropFilter: 'blur(10px)',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: { xs: 64, md: 72 } }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: 'inherit', textDecoration: 'none', flexGrow: 1 }}
          >
            <Box component="img" src="/images/crates.png" alt="" sx={{ width: 32, height: 32 }} />
            <Typography variant="h6" component="span" sx={{ fontFamily: '"Fraunces", serif', fontSize: '1.3rem' }}>
              Curated Crates
            </Typography>
          </Box>

          <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {links.map(({ to, label, end }) => (
              <Button key={to} component={NavLink} to={to} end={end} sx={navLinkSx}>
                {label}
              </Button>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
            {loggedIn ? (
              <Button variant="outlined" color="primary" onClick={() => Auth.logout()}>
                Sign out
              </Button>
            ) : (
              <>
                <Button component={RouterLink} to="/signin" sx={navLinkSx}>
                  Sign in
                </Button>
                <Button component={RouterLink} to="/signup" variant="contained">
                  Get started
                </Button>
              </>
            )}
          </Stack>

          <IconButton aria-label={`Open cart (${cartCount} items)`} onClick={() => dispatch({ type: TOGGLE_CART })}>
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>

          <IconButton aria-label="Open menu" onClick={() => setMenuOpen(true)} sx={{ display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 260, py: 2 }} role="presentation" onClick={() => setMenuOpen(false)}>
          <List>
            {links.map(({ to, label }) => (
              <ListItemButton key={to} component={RouterLink} to={to}>
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <List>
            {loggedIn ? (
              <ListItemButton onClick={() => Auth.logout()}>
                <ListItemText primary="Sign out" />
              </ListItemButton>
            ) : (
              <>
                <ListItemButton component={RouterLink} to="/signin">
                  <ListItemText primary="Sign in" />
                </ListItemButton>
                <ListItemButton component={RouterLink} to="/signup">
                  <ListItemText primary="Create account" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
