import React, { useContext } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

// Sample products
const products = [
  { id: '1', name: 'Headphones', price: 500 },
  { id: '2', name: 'Keyboard', price: 850 },
  { id: '3', name: 'Mouse', price: 350 },
  { id: '4', name: 'Speaker', price: 650 },
];

export default function ShopTab() {

  // Accesses shared data using useContext
  const { addToCart, saving } = useContext(AppContext);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>ShopEasy</Text>

      <Text style={styles.subtitle}>
        Choose your favorite products
      </Text>

      {saving && (
        <Text style={styles.loading}>
          Saving...
        </Text>
      )}

      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (

          <View style={styles.productCard}>

            <View>
              <Text style={styles.productName}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                ₱{item.price}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.buttonText}>
                Add to Cart
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    marginBottom: 15,
  },

  loading: {
    color: '#E67E22',
    fontWeight: 'bold',
    marginBottom: 10,
  },

    // Styling for each product card
  productCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
 // Styling for product names
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },

   // Styling for product prices
  price: {
    fontSize: 15,
    color: '#666',
    marginTop: 5,
  },
  
  // Styling for the Add to Cart button
  button: {
    backgroundColor: '#3867D6',
    padding: 10,
    borderRadius: 8,
  },

    // Styling for the button text
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
