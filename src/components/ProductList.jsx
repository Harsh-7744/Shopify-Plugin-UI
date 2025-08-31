import React from 'react';
import { Card, Box, Grid, Text, Button, Badge, InlineStack } from '@shopify/polaris';

export default function ProductList({ products, qtyInCartById, onAdd }) {
  return (
    <Card>
      <Box padding="400">
        <Text as="h3" variant="headingMd">Products</Text>
      </Box>
      <Box padding="400" paddingBlockStart="0">
        <Grid columns={{xs: 1, sm: 2, md: 3, lg: 4}} gap="400">
          {products.map((p) => {
            const inCart = qtyInCartById.get(p.id) || 0;
            const remaining = Math.max(0, p.inventory - inCart);
            const outOfStock = remaining === 0;
            return (
              <Grid.Cell key={p.id}>
                <Card>
                  <Box padding="400">
                    <InlineStack align="space-between">
                      <Text as="h4" variant="headingSm">{p.title}</Text>
                      <Badge tone={outOfStock ? 'critical' : remaining <= 3 ? 'warning' : 'success'}>
                        {outOfStock ? 'Out of stock' : `${remaining} left`}
                      </Badge>
                    </InlineStack>
                    <Box paddingBlockStart="200">
                      <Text as="p" variant="bodyMd">${p.price.toFixed(2)}</Text>
                    </Box>
                    <Box paddingBlockStart="300">
                      <Button onClick={() => onAdd(p)} disabled={outOfStock} variant="primary">
                        Add to cart
                      </Button>
                    </Box>
                  </Box>
                </Card>
              </Grid.Cell>
            );
          })}
        </Grid>
      </Box>
    </Card>
  );
}
