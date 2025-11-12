import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Image,
  FlatList
} from 'react-native';
import { useMenu } from '../context/MenuContext';
import { Course } from '../types';

const PREDEFINED_ITEMS = [
  // Appetizers
  { name: 'Golden Spring Rolls', description: 'Crispy rolls with shrimp & veggies', course: 'Appetizers' as Course, price: '9.99' },
  { name: 'Garlic Butter Mushrooms', description: 'Sautéed mushrooms in creamy garlic sauce', course: 'Appetizers' as Course, price: '11.49' },
  { name: 'Mini Chicken Bites', description: 'Tender bites served with spicy dip', course: 'Appetizers' as Course, price: '10.29' },

  // Main Courses
  { name: 'Grilled Salmon Deluxe', description: 'Fresh salmon with lemon butter sauce', course: 'Main Courses' as Course, price: '29.99' },
  { name: 'Spicy Beef Ramen', description: 'Rich broth, noodles & marinated beef', course: 'Main Courses' as Course, price: '18.99' },
  { name: 'Creamy Alfredo Pasta', description: 'Classic pasta with creamy parmesan sauce', course: 'Main Courses' as Course, price: '16.99' },

  // Desserts
  { name: 'Mango Cheesecake', description: 'Creamy cheesecake with tropical flavor', course: 'Desserts' as Course, price: '8.99' },
  { name: 'Nutella Lava Cake', description: 'Warm chocolate cake with molten Nutella', course: 'Desserts' as Course, price: '9.49' },
  { name: 'Vanilla Panna Cotta', description: 'Italian dessert with berry topping', course: 'Desserts' as Course, price: '7.99' },

  // Beverages
  { name: 'Iced Matcha Latte', description: 'Refreshing green tea latte with milk foam', course: 'Beverages' as Course, price: '6.99' },
  { name: 'Citrus Mojito', description: 'Lime, mint & sparkling soda mix', course: 'Beverages' as Course, price: '5.49' },
  { name: 'Caramel Cold Brew', description: 'Coffee with caramel and sweet cream', course: 'Beverages' as Course, price: '5.99' },
];

const COURSES: Course[] = ['Appetizers', 'Main Courses', 'Desserts', 'Beverages'];

export default function HomeScreen({ navigation }: any) {
  const { items, addItem, removeItem, getTotalItems, getAveragePriceByCourse } = useMenu();

  const handleAddItem = (item: any) => addItem(item);
  const isItemAdded = (itemName: string) => items.some(item => item.name === itemName);

  // === AVERAGE PRICE DISPLAY BY COURSE ===
  const renderAveragePriceSection = () => (
    <View style={styles.averagePriceSection}>
      <Text style={styles.averagePriceTitle}>Average Prices by Course</Text>
      <View style={styles.averagePriceGrid}>
        {COURSES.map((course) => (
          <View key={course} style={styles.averagePriceItem}>
            <Text style={styles.averagePriceCourse}>{course}</Text>
            <Text style={styles.averagePriceValue}>
              R{getAveragePriceByCourse(course)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  // === AFFICHAGE D'UN PLAT ===
  const renderPredefinedItem = ({ item }: any) => (
    <View style={styles.gridItem}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemCourse}>{item.course}</Text>
      </View>
      <Text style={styles.itemDescription}>{item.description}</Text>
      <View style={styles.itemFooter}>
        <Text style={styles.itemPrice}>R{item.price}</Text>
        <TouchableOpacity 
          style={[styles.addBtn, isItemAdded(item.name) && styles.addedBtn]}
          onPress={() => handleAddItem(item)}
          disabled={isItemAdded(item.name)}
        >
          <Text style={styles.addBtnText}>
            {isItemAdded(item.name) ? 'Added' : 'Add +'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // === AFFICHAGE D'UN ITEM AJOUTÉ ===
  const renderAddedItem = ({ item }: any) => (
    <View style={styles.addedItem}>
      <View style={styles.addedItemContent}>
        <View style={styles.addedItemLeft}>
          <Text style={styles.addedItemName}>{item.name}</Text>
          <Text style={styles.addedItemDetails}>{item.course} • R{item.price}</Text>
        </View>
        <TouchableOpacity 
          style={styles.removeButton}
          onPress={() => removeItem(item.id)}
        >
          <Text style={styles.removeButtonText}>×</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* === Section Chef (Nouveau Design) === */}
      <View style={styles.chefCard}>
        <View style={styles.chefLeft}>
          <Image 
            source={require('../assets/images/tacos.jpeg')}
            style={styles.chefAvatar}
          />
          <View style={styles.chefText}>
            <Text style={styles.chefTitle}>Christoffel</Text>
            <Text style={styles.chefSubtitle}>Create and customize your dishes</Text>
          </View>
        </View>
        <View style={styles.badgeBox}>
          <Text style={styles.badgeCount}>{getTotalItems()}</Text>
          <Text style={styles.badgeLabel}>Created</Text>
        </View>
      </View>

      {/* === Average Price Section === */}
      {renderAveragePriceSection()}

      {/* === Section des items ajoutés === */}
      {items.length > 0 && (
        <View style={styles.addedSection}>
          <Text style={styles.sectionTitle}>Your Added Items ({items.length})</Text>
          <FlatList
            data={items}
            renderItem={renderAddedItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.addedList}
          />
        </View>
      )}

      {/* === Catalogue des plats prédéfinis === */}
      <View style={styles.catalogSection}>
        <Text style={styles.sectionTitle}>Menu</Text>
        <Text style={styles.sectionSubtitle}>Pick items to enrich your menu</Text>
        
        <FlatList
          data={PREDEFINED_ITEMS}
          renderItem={renderPredefinedItem}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* === Bouton flottant === */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddMenu')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6FB' },

  // === Section Chef (nouveau style) ===
  chefCard: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  chefLeft: { flexDirection: 'row', alignItems: 'center' },
  chefAvatar: { width: 70, height: 70, borderRadius: 35, borderWidth: 3, borderColor: '#7D5FFF' },
  chefText: { marginLeft: 12 },
  chefTitle: { fontSize: 18, fontWeight: '800', color: '#2D2F45' },
  chefSubtitle: { fontSize: 13, color: '#7B7D8C' },
  badgeBox: {
    backgroundColor: '#7D5FFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  badgeCount: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  badgeLabel: { color: '#EAE7FF', fontSize: 10, fontWeight: '600' },

  // === Average Price Section ===
  averagePriceSection: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    marginTop: 0,
    padding: 20,
    borderRadius: 18,
    shadowColor: '#7D5FFF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  averagePriceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2F45',
    marginBottom: 15,
    textAlign: 'center',
  },
  averagePriceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  averagePriceItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F8F9FF',
    borderRadius: 12,
  },
  averagePriceCourse: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7B7D8C',
    marginBottom: 5,
    textAlign: 'center',
  },
  averagePriceValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#7D5FFF',
  },

  // === Section Items ajoutés ===
  addedSection: {
    backgroundColor: '#E7F0FD',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    borderRadius: 15,
  },
  addedList: { marginTop: 8 },
  addedItem: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  addedItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addedItemLeft: { flex: 1, marginRight: 8 },
  addedItemName: { fontSize: 14, fontWeight: '700', color: '#2D2F45', marginBottom: 3 },
  addedItemDetails: { fontSize: 12, color: '#7B7D8C' },
  removeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },

  // === Catalogue ===
  catalogSection: { flex: 1, paddingHorizontal: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#2D2F45', marginBottom: 5 },
  sectionSubtitle: { fontSize: 14, color: '#7B7D8C', marginBottom: 10 },
  grid: { paddingBottom: 100 },
  gridItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 6,
    padding: 15,
    borderRadius: 12,
    minHeight: 150,
    borderLeftWidth: 4,
    borderLeftColor: '#7D5FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: { marginBottom: 8 },
  itemName: { fontSize: 14, fontWeight: '700', color: '#2D2F45' },
  itemCourse: { fontSize: 11, color: '#7D5FFF', fontWeight: '600', textTransform: 'uppercase' },
  itemDescription: { fontSize: 12, color: '#7B7D8C', marginBottom: 10 },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemPrice: { fontSize: 14, fontWeight: '800', color: '#5CB8FF' },
  addBtn: { backgroundColor: '#7D5FFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  addedBtn: { backgroundColor: '#5CB8FF' },
  addBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },

  // === Bouton flottant ===
  fab: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#7D5FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: { color: '#FFF', fontSize: 26, fontWeight: '400' },
});