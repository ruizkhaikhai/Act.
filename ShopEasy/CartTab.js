import React, { useContext } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function CartTab() {

  // Accesses shared cart data and functions
  const { cart, removeFromCart, totalItems, saving } =
    useContext(AppContext);

  // Calculates the total price of all products
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>My Cart</Text>

      <Text style={styles.subtitle}>
        Total Items: {totalItems}
      </Text>

      {saving && (
        <Text style={styles.loading}>
          Saving...
        </Text>
      )}

      {cart.length === 0 ? (

        <Text style={styles.empty}>
          Your cart is empty.
        </Text>

      ) : (

        <FlatList
          data={cart}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (

            <View style={styles.cartCard}>

              <View>
                <Text style={styles.productName}>
                  {item.name}
                </Text>

                <Text style={styles.details}>
                  ₱{item.price} x {item.quantity}
                </Text>

                <Text style={styles.subtotal}>
                  Subtotal: ₱{item.price * item.quantity}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromCart(item.id)}
              >
                <Text style={styles.buttonText}>
                  Remove
                </Text>
              </TouchableOpacity>

            </View>
          )}
        />

      )}

      <View style={styles.totalContainer}>
        <Text style={styles.totalLabel}>
          Total Price:
        </Text>

        <Text style={styles.totalPrice}>
          ₱{totalPrice}
        </Text>
      </View>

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

  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 17,
    color: '#888',
  },

  cartCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },

  details: {
    color: '#777',
    marginTop: 5,
  },

    // Styling for the product subtotal
  subtotal: {
    color: '#3867D6',
    marginTop: 5,
    fontWeight: 'bold',
  },

   // Styling for the Remove button
  removeButton: {
    backgroundColor: '#E74C3C',
    padding: 10,
    borderRadius: 8,
  },

   // Styling for the Remove button text
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

   // Styling for the total price container
  totalContainer: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

   // Styling for the Total Price label
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  
// Styling for the calculated total price
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3867D6',
  },
});
