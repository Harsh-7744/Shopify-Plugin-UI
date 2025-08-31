import React from 'react';
import {
  Card, Box, Text, InlineStack, Button, TextField, Divider
} from '@shopify/polaris';

export default function Cart({ items, products, onUpdateQty, onRemove, total }) {
  const productById = new Map(products.map(p => [p.id, p]));

  return (
    <Card>
      <Box padding="400">
        <Text as="h3" variant="headingMd">Cart</Text>
      </Box>
      <Box padding="400" paddingBlockStart="0">
        {items.length === 0 ? (
          <Text as="p" variant="bodyMd">Your cart is empty.</Text>
        ) : (
          <Box>
            {items.map((item, idx) => {
              const product = productById.get(item.id);
              const max = product?.inventory ?? 99;
              return (
                <Box key={item.id} paddingBlockEnd="300">
                  <InlineStack align="space-between" blockAlign="center">
                    <Box>
                      <Text as="p" variant="bodyMd">{item.title}</Text>
                      <Text as="p" variant="bodySm" tone="subdued">${item.price.toFixed(2)}</Text>
                    </Box>
                    <InlineStack gap="200" blockAlign="center">
                      <Box minWidth="96px">
                        <TextField
                          label="Qty"
                          labelHidden
                          type="number"
                          value={String(item.quantity)}
                          onChange={(v) => {
                            const num = parseInt(v || '1', 10);
                            onUpdateQty(item.id, isNaN(num) ? 1 : num);
                          }}
                          autoComplete="off"
                          min={1}
                          max={max}
                          inputMode="numeric"
                        />
                      </Box>
                      <Button tone="critical" onClick={() => onRemove(item.id)}>
                        Remove
                      </Button>
                    </InlineStack>
                  </InlineStack>
                  {idx < items.length - 1 && <Divider />}
                </Box>
              );
            })}

            <Box paddingBlockStart="400">
              <InlineStack align="space-between">
                <Text as="p" variant="headingSm">Total</Text>
                <Text as="p" variant="headingSm">${total.toFixed(2)}</Text>
              </InlineStack>
            </Box>
          </Box>
        )}
      </Box>
    </Card>
  );
}
