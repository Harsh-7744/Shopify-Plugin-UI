import React, { useEffect, useMemo, useState } from 'react';
import {
  AppProvider,
  Page,
  Layout,
  Card,
  Text,
  Banner,
  InlineStack,
  Box,
  Spinner,
} from '@shopify/polaris';
import en from '@shopify/polaris/locales/en.json';
import LoginModal from './components/LoginModal.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';

export default function App() {
  const [customer, setCustomer] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/public/data.json');
        if (!res.ok) throw new Error('Failed to fetch data.json');
        const data = await res.json();
        setCustomer(data.customer);
        setProducts(data.products);
        setCart(data.cart ?? []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const qtyInCartById = useMemo(() => {
    const map = new Map();
    for (const item of cart) {
      map.set(item.id, (map.get(item.id) || 0) + item.quantity);
    }
    return map;
  }, [cart]);

  function addToCart(product) {
    const currentQty = qtyInCartById.get(product.id) || 0;
    if (currentQty + 1 > product.inventory) return;
    setCart(prev => {
      const idx = prev.findIndex(i => i.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, quantity: 1 }];
    });
  }

  function updateQuantity(id, quantity) {
    setCart(prev => {
      const product = products.find(p => p.id === id);
      if (!product) return prev;
      const safeQty = Math.max(1, Math.min(quantity, product.inventory));
      return prev.map(item => item.id === id ? { ...item, quantity: safeQty } : item);
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <AppProvider i18n={en}>
      <Page title="Shopify Plugin UI — Simulation">
        {!loggedIn && (
          <LoginModal
            open={!loggedIn}
            onLogin={() => setLoggedIn(true)}
          />
        )}

        <Layout>
          <Layout.Section>
            {loading && (
              <Card>
                <Box padding="400">
                  <InlineStack align="start" gap="200">
                    <Spinner accessibilityLabel="Loading" size="small" />
                    <Text as="p" variant="bodyMd">Loading data.json…</Text>
                  </InlineStack>
                </Box>
              </Card>
            )}

            {error && (
              <Banner tone="critical" title="Failed to load data.json">
                <p>{error}</p>
              </Banner>
            )}
          </Layout.Section>

          {!loading && !error && (
            <>
              <Layout.Section>
                <Card>
                  <Box padding="400">
                    <Text as="h2" variant="headingLg">
                      {customer ? `Welcome, ${customer.name}` : 'Welcome'}
                    </Text>
                    <Text as="p" variant="bodyMd">
                      This app simulates a Shopify plugin UI.
                    </Text>
                  </Box>
                </Card>
              </Layout.Section>

              <Layout.Section>
                <ProductList
                  products={products}
                  qtyInCartById={qtyInCartById}
                  onAdd={addToCart}
                />
              </Layout.Section>

              <Layout.Section secondary>
                <Cart
                  items={cart}
                  products={products}
                  onUpdateQty={updateQuantity}
                  onRemove={removeFromCart}
                  total={total}
                />
              </Layout.Section>
            </>
          )}
        </Layout>
      </Page>
    </AppProvider>
  );
}
