import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'

import { useSelector } from 'react-redux'

import FoodCard from '../components/FoodCard'

function SavedPage() {

  const savedItems = useSelector(
    (state) => state.saved.items
  )

  return (
    <Container
      maxWidth="lg"
      sx={{ py: 4 }}
    >

      <Typography
        variant="h4"
        gutterBottom
        fontWeight={800}
      >
        Saved Items
      </Typography>

      {savedItems.length === 0 ? (

        <Box sx={{ mt: 4 }}>
          <Typography color="text.secondary">
            No saved items yet.
          </Typography>
        </Box>

      ) : (

        <Grid
          container
          spacing={3}
          sx={{ mt: 1 }}
        >

          {savedItems.map((product) => (

            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={product.id}
            >
              <FoodCard product={product} />
            </Grid>

          ))}

        </Grid>

      )}

    </Container>
  )
}

export default SavedPage