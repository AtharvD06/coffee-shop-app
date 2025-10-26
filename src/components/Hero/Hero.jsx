import React from 'react';
import { Container, Typography, Button, Box, Stack } from '@mui/material';
import Espresso from '../../assets/images/espresso.jpg';

const Hero = () => {
  return (
    <Container id="home">
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '85vh',
        }}
      >
        <Box
          sx={{
            width: { xs: '100%', md: '50%' },
            padding: '3rem 0',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '.5rem',
            alignItems: 'center',
          }}
        >
          <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '4rem' } }}>
            Coffee for all
          </Typography>
          <Typography variant="h4" sx={{ fontSize: { xs: '1rem', md: '1.5rem' } }}>
            The best coffee in town, brewed fresh every day.
          </Typography>

          {/* ✅ Button moved inside text box */}
          <Button variant="contained" color="secondary" sx={{ mt: 3 }}>
            Order Now
          </Button>
        </Box>

        <Box
          sx={{
            width: { xs: '100%', md: '50%' },
            padding: 2,
            textAlign: 'center',
          }}
        >
          <img
            src={Espresso}
            alt="Espresso"
            style={{
              width: '100%',
              maxHeight: '500px',
              objectFit: 'cover',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            }}
          />
        </Box>
      </Stack>
    </Container>
  );
};

export default Hero;
