import React from 'react';
import products from '../../assets/Coffee.js';
import {
  Box,
  Button,
  Typography,
  Card,
  CardMedia,
  Grid
} from '@mui/material';

const Coffee = () => {
  return (
    <Box sx={{ my: '5rem' }} id="coffee">
      <Typography variant="h5" sx={{ textAlign: 'center', mb: '2rem' }}>
        Featured Coffee Products
      </Typography>

      <Grid container spacing={3} sx={{ padding: 3, justifyContent: 'center' }}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ maxWidth: 345, textAlign: 'center', padding: 2 }}>
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.title}
              />
              <Typography variant="h6">{product.title}</Typography>
              <Typography variant="h6"color="text.secondary" >{product.description}</Typography>
              <Typography variant="body2" color="primary" >${product.price}</Typography>
              <Button variant="contained" color="secondary" sx={{ mt: 2 }}>
                Add to Cart
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Coffee;
