import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

/** Consistent eyebrow + title + subtitle block used at the top of each page and section. */
function PageHeader({ eyebrow, title, subtitle, align = 'center', component = 'h1' }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: 720, mx: align === 'center' ? 'auto' : 0, mb: { xs: 4, md: 6 } }}>
      {eyebrow && (
        <Typography variant="overline" color="secondary.main" display="block" sx={{ mb: 1 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h3" component={component} sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography color="text.secondary" sx={{ mt: 2, fontSize: '1.075rem' }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

PageHeader.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.node,
  align: PropTypes.oneOf(['left', 'center']),
  component: PropTypes.elementType,
};

export default PageHeader;
