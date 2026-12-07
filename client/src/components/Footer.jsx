import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, IconButton, Link, Stack, Typography } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

const socials = [
  { label: 'Email us', href: 'mailto:curatedcrates@gmail.com', Icon: EmailOutlinedIcon },
  { label: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
];

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'rgba(255,255,255,0.8)', mt: 'auto', py: 5 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Box>
            <Typography sx={{ fontFamily: '"Fraunces", serif', fontSize: '1.25rem', color: '#fff' }}>
              Curated Crates
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              Handpicked boxes, delivered on your schedule.
            </Typography>
          </Box>

          <Stack direction="row" spacing={3}>
            <Link component={RouterLink} to="/" color="inherit" underline="hover">Shop</Link>
            <Link component={RouterLink} to="/howitworks" color="inherit" underline="hover">How it works</Link>
          </Stack>

          <Stack direction="row" spacing={1}>
            {socials.map(({ label, href, Icon }) => (
              <IconButton
                key={label}
                component="a"
                href={href}
                aria-label={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                sx={{ color: 'inherit', '&:hover': { color: 'secondary.main' } }}
              >
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Stack>
        </Stack>

        <Typography variant="caption" display="block" sx={{ mt: 4, opacity: 0.6 }}>
          © {new Date().getFullYear()} Curated Crates. A bootcamp project by Chris Natale, Joshua Robertson, Scott
          Reynolds and Seth Valentine.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
