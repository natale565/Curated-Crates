import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid2 as Grid, Stack, Typography } from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import EventRepeatOutlinedIcon from '@mui/icons-material/EventRepeatOutlined';
import PageHeader from '../components/PageHeader';
import ProductList from '../components/ProductList';
import { STEPS } from './howItWorksSteps';

const HERO_IMAGES = ['coffee-box.jpg', 'wine-box.jpg', 'snack-box2.jpg', 'dog-box.jpg'];

const PERKS = [
  { Icon: AutoAwesomeOutlinedIcon, title: 'Handpicked', body: 'Every item is chosen by people who care about quality.' },
  { Icon: EventRepeatOutlinedIcon, title: 'Flexible', body: 'Monthly or quarterly. Pause or restart any time.' },
  { Icon: LocalShippingOutlinedIcon, title: 'Delivered', body: 'Straight to your doorstep, ready to unbox.' },
];

function Hero() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" color="secondary.main">
            Subscription boxes, thoughtfully curated
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.6rem', sm: '3.2rem', md: '3.8rem' }, lineHeight: 1.05, mt: 1 }}
          >
            Discover something new in every crate.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 3, fontSize: '1.15rem', maxWidth: 520 }}>
            Premium coffee, gourmet snacks, artisan wine, grooming essentials and more, handpicked and delivered on
            your schedule.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
            <Button href="#boxes" variant="contained" size="large">
              Shop the boxes
            </Button>
            <Button component={RouterLink} to="/howitworks" variant="outlined" size="large">
              How it works
            </Button>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            {HERO_IMAGES.map((src, i) => (
              <Box
                key={src}
                component="img"
                src={`/images/${src}`}
                alt=""
                sx={{
                  width: '100%',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  borderRadius: 4,
                  boxShadow: '0 20px 40px rgba(31,36,33,0.12)',
                  transform: i % 2 ? 'translateY(24px)' : 'none',
                }}
              />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

function Perks() {
  return (
    <Box sx={{ borderBlock: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          {PERKS.map(({ Icon, title, body }) => (
            <Grid key={title} size={{ xs: 12, md: 4 }}>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Icon color="secondary" />
                <Box>
                  <Typography fontWeight={600}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {body}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function StepsTeaser() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
      <PageHeader eyebrow="How it works" title="Three steps to your first crate" component="h2" />
      <Grid container spacing={4}>
        {STEPS.map((step, i) => (
          <Grid key={step.title} size={{ xs: 12, md: 4 }}>
            <Typography variant="h3" component="p" color="secondary.main" sx={{ fontSize: '2.25rem' }}>
              0{i + 1}
            </Typography>
            <Typography variant="h6" component="h3" sx={{ mt: 1 }}>
              {step.title}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {step.body}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Perks />
      <Container id="boxes" maxWidth="lg" sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 80 }}>
        <PageHeader
          eyebrow="The collection"
          title="Our subscription boxes"
          subtitle="Pick a box, choose how often you'd like it, and we'll take care of the rest."
          component="h2"
        />
        <ProductList />
      </Container>
      <Box sx={{ bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
        <StepsTeaser />
      </Box>
    </>
  );
}

export default HomePage;
