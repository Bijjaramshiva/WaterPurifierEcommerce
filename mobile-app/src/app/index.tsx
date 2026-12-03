
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

const products = [
  {
    id: 1,
    name: 'RO Water Purifier',
    description: 'Advanced 7-stage purification',
    price: '₹12,999',
    emoji: '💧',
  },
  {
    id: 2,
    name: 'UV Water Purifier',
    description: 'UV technology protection',
    price: '₹8,999',
    emoji: '🚰',
  },
  {
    id: 3,
    name: 'Copper Water Purifier',
    description: 'Copper enriched purification',
    price: '₹15,499',
    emoji: '✨',
  },
  {
    id: 4,
    name: 'Alkaline Water Purifier',
    description: 'Healthy alkaline water',
    price: '₹18,999',
    emoji: '🌊',
  },
];

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(0);

  const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#0879C9" barStyle="light-content" />

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.logo}>AQUA PURE</Text>
              <Text style={styles.tagline}>Pure Water, Healthy Life</Text>
            </View>

            <TouchableOpacity style={styles.cartButton}>
              <Text style={styles.cartText}>🛒 {cart}</Text>
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
                style={styles.searchInput}
                placeholder="Search water purifiers..."
                placeholderTextColor="#888"
                value={search}
                onChangeText={setSearch}
            />
          </View>

          {/* Banner */}
          <View style={styles.banner}>
            <Text style={styles.bannerSmall}>SPECIAL OFFER</Text>
            <Text style={styles.bannerTitle}>
              Pure Water{'\n'}For Your Family
            </Text>
            <Text style={styles.bannerSubtitle}>
              Discover our advanced water purifiers
            </Text>
            <Text style={styles.bannerOffer}>UP TO 30% OFF</Text>
          </View>

          {/* Categories */}
          <Text style={styles.sectionTitle}>Shop By Category</Text>

          <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categories}
          >
            {[
              ['💧', 'RO Purifiers'],
              ['🚰', 'UV Purifiers'],
              ['✨', 'Copper'],
              ['🌊', 'Alkaline'],
            ].map(([emoji, name]) => (
                <TouchableOpacity
                    key={name}
                    style={styles.category}
                    onPress={() => setSearch(name.split(' ')[0])}
                >
                  <Text style={styles.categoryEmoji}>{emoji}</Text>
                  <Text style={styles.categoryName}>{name}</Text>
                </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Products */}
          <View style={styles.productHeading}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>

          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
                <View style={styles.productCard} key={product.id}>
                  <View style={styles.productImage}>
                    <Text style={styles.productEmoji}>{product.emoji}</Text>
                  </View>

                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productDescription}>
                    {product.description}
                  </Text>
                  <Text style={styles.productPrice}>{product.price}</Text>

                  <TouchableOpacity
                      style={styles.addButton}
                      onPress={() => setCart(cart + 1)}
                  >
                    <Text style={styles.addButtonText}>Add to Cart +</Text>
                  </TouchableOpacity>
                </View>
            ))}
          </View>

          {filteredProducts.length === 0 && (
              <Text style={styles.emptyText}>No products found.</Text>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              AQUA PURE - Pure Water, Healthy Life
            </Text>
            <Text style={styles.footerSubtext}>
              Thank you for shopping with us!
            </Text>
          </View>
        </ScrollView>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },
  header: {
    backgroundColor: '#0879C9',
    padding: 20,
    paddingTop: 45,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  tagline: {
    color: '#D8F0FF',
    fontSize: 12,
    marginTop: 4,
  },
  cartButton: {
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 12,
  },
  cartText: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  searchBox: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  searchIcon: {
    fontSize: 19,
  },
  searchInput: {
    flex: 1,
    padding: 13,
    fontSize: 14,
    color: '#222222',
  },
  banner: {
    backgroundColor: '#075B9B',
    marginHorizontal: 16,
    padding: 22,
    borderRadius: 18,
  },
  bannerSmall: {
    color: '#BDE9FF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 10,
  },
  bannerSubtitle: {
    color: '#E2F4FF',
    marginTop: 8,
    fontSize: 13,
  },
  bannerOffer: {
    color: '#075B9B',
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    padding: 9,
    borderRadius: 7,
    fontWeight: 'bold',
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#18334A',
    marginLeft: 16,
    marginTop: 24,
    marginBottom: 14,
  },
  categories: {
    paddingHorizontal: 12,
    gap: 12,
  },
  category: {
    width: 100,
    backgroundColor: '#FFFFFF',
    padding: 13,
    alignItems: 'center',
    borderRadius: 13,
    elevation: 2,
  },
  categoryEmoji: {
    fontSize: 30,
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '600',
    color: '#18334A',
    marginTop: 8,
    textAlign: 'center',
  },
  productHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 16,
  },
  viewAll: {
    color: '#0879C9',
    fontWeight: 'bold',
    marginTop: 10,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 2,
  },
  productImage: {
    backgroundColor: '#E5F4FF',
    height: 105,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  productEmoji: {
    fontSize: 53,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#18334A',
    marginTop: 10,
  },
  productDescription: {
    color: '#777777',
    fontSize: 10,
    marginTop: 5,
  },
  productPrice: {
    color: '#0879C9',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 9,
  },
  addButton: {
    backgroundColor: '#0879C9',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyText: {
    textAlign: 'center',
    margin: 25,
    color: '#777777',
  },
  footer: {
    backgroundColor: '#075B9B',
    padding: 22,
    alignItems: 'center',
    marginTop: 15,
  },
  footerText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footerSubtext: {
    color: '#D8F0FF',
    fontSize: 12,
    marginTop: 6,
  },
});
