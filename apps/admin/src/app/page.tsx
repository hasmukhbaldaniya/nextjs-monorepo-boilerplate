import { Container, Typography, Box } from '@mui/material';
import { Button, Card } from '@repo/ui';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Welcome to Admin Dashboard
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom align="center" color="text.secondary">
          Built with Next.js, MUI, and Styled Components
        </Typography>

        <Box sx={{ mt: 6, display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <Card hoverable sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              🎨 Beautiful UI
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Built with Material-UI and Styled Components for a modern, responsive design.
            </Typography>
            <Button variant="contained" component={Link} href="/dashboard">
              View Dashboard
            </Button>
          </Card>

          <Card hoverable sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              ⚡ Best Practices
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Includes error boundaries, SEO optimization, security headers, and more.
            </Typography>
            <Button variant="outlined" component={Link} href="/docs">
              Read Docs
            </Button>
          </Card>

          <Card hoverable sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              🚀 Ready to Deploy
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Optimized build configuration with Docker support and environment validation.
            </Typography>
            <Button variant="outlined" component={Link} href="/settings">
              Settings
            </Button>
          </Card>
        </Box>
      </Box>
    </Container>
  );
}

