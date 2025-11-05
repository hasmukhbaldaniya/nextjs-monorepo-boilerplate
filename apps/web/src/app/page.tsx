import { Container, Typography, Box, Grid } from '@mui/material';
import { Button, Card } from '@repo/ui';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h1" component="h1" gutterBottom sx={{ fontSize: { xs: '3rem', md: '4rem' } }}>
          Welcome to Your App
        </Typography>
        <Typography variant="h5" component="h2" color="text.secondary" sx={{ mb: 6 }}>
          A modern Next.js boilerplate with MUI and Styled Components
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 8 }}>
          <Button variant="contained" size="large" component={Link} href="/getting-started">
            Get Started
          </Button>
          <Button variant="outlined" size="large" component={Link} href="/docs">
            Documentation
          </Button>
        </Box>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Card hoverable sx={{ p: 4, height: '100%' }}>
              <Typography variant="h4" gutterBottom>
                ⚡ Fast
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Built with Next.js 15 App Router for optimal performance and developer experience.
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card hoverable sx={{ p: 4, height: '100%' }}>
              <Typography variant="h4" gutterBottom>
                🎨 Beautiful
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Material-UI components with Styled Components for flexible, beautiful designs.
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card hoverable sx={{ p: 4, height: '100%' }}>
              <Typography variant="h4" gutterBottom>
                🔒 Secure
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Built-in security headers, environment validation, and best practices.
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

