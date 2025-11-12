import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useMenu } from '../context/MenuContext';
import { Course } from '../types';

export default function MenuListScreen({ navigation }: any) {
  const { items, getTotalItems, getItemsByCourse, removeItem } = useMenu();
  const [selectedFilter, setSelectedFilter] = useState<Course | 'All'>('All');

  const COURSES: Course[] = ['Appetizers', 'Main Courses', 'Desserts', 'Beverages'];

  // Filtrer les items selon le filtre sélectionné
  const getFilteredItems = () => {
    if (selectedFilter === 'All') return items;
    return getItemsByCourse(selectedFilter);
  };

  const renderCourseSection = (course: Course) => {
    const courseItems = selectedFilter === 'All' 
      ? getItemsByCourse(course) 
      : getFilteredItems();
    
    if (courseItems.length === 0) return null;

    // Si un filtre spécifique est actif, ne pas afficher les en-têtes de cours
    if (selectedFilter !== 'All') {
      return (
        <View key={course}>
          {courseItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => navigation.navigate('ItemDetails', { item })}
            >
              <View style={styles.itemContent}>
                <View style={styles.itemMain}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDescription}>{item.description}</Text>
                  <Text style={styles.itemCourseTag}>{item.course}</Text>
                </View>
                <View style={styles.itemSide}>
                  <Text style={styles.itemPrice}>R{item.price}</Text>
                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => removeItem(item.id)}
                  >
                    <Text style={styles.deleteButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    return (
      <View key={course} style={styles.courseSection}>
        <View style={styles.courseHeader}>
          <Text style={styles.courseTitle}>{course}</Text>
          <Text style={styles.courseCount}>{courseItems.length} items</Text>
        </View>

        {courseItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => navigation.navigate('ItemDetails', { item })}
          >
            <View style={styles.itemContent}>
              <View style={styles.itemMain}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
              <View style={styles.itemSide}>
                <Text style={styles.itemPrice}>R{item.price}</Text>
                <TouchableOpacity 
                  style={styles.deleteButton}
                  onPress={() => removeItem(item.id)}
                >
                  <Text style={styles.deleteButtonText}>×</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const filteredItemsCount = getFilteredItems().length;

  return (
    <View style={styles.container}>
      {/* === FILTRES - 2 lignes: 3 + 2 === */}
      <View style={styles.filterSection}>
        {/* Première ligne: 3 boutons */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === 'All' && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter('All')}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === 'All' && styles.filterTextActive
            ]}>
              All ({getTotalItems()})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === 'Appetizers' && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter('Appetizers')}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === 'Appetizers' && styles.filterTextActive
            ]}>
              Appetizers ({getItemsByCourse('Appetizers').length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === 'Main Courses' && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter('Main Courses')}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === 'Main Courses' && styles.filterTextActive
            ]}>
              Main Courses ({getItemsByCourse('Main Courses').length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Deuxième ligne: 2 boutons */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === 'Desserts' && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter('Desserts')}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === 'Desserts' && styles.filterTextActive
            ]}>
              Desserts ({getItemsByCourse('Desserts').length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === 'Beverages' && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter('Beverages')}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === 'Beverages' && styles.filterTextActive
            ]}>
              Beverages ({getItemsByCourse('Beverages').length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {getTotalItems() === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No dishes added yet</Text>
          <Text style={styles.emptyText}>
            Start building your menu by adding dishes from the catalog!
          </Text>
        </View>
      ) : filteredItemsCount === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No {selectedFilter} found</Text>
          <Text style={styles.emptyText}>
            Try selecting a different category or add more dishes!
          </Text>
        </View>
      ) : (
        <FlatList
          data={selectedFilter === 'All' ? COURSES : [selectedFilter]}
          renderItem={({ item }) => renderCourseSection(item as Course)}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6FB' },

  // === Section Filtres ===
  filterSection: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  filterChip: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E5E0FF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: '#7D5FFF',
    borderColor: '#7D5FFF',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7B7D8C',
    textAlign: 'center',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },

  // === Liste ===
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },

  // === Section d'un cours ===
  courseSection: {
    marginBottom: 25,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2D2F45',
  },
  courseCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
    backgroundColor: '#7D5FFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },

  // === Item ===
  menuItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#7D5FFF',
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemMain: { flex: 1, marginRight: 15 },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D2F45',
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 12,
    color: '#7B7D8C',
    lineHeight: 17,
    marginBottom: 4,
  },
  itemCourseTag: {
    fontSize: 11,
    color: '#7D5FFF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  itemSide: { alignItems: 'flex-end' },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#5CB8FF',
    marginBottom: 8,
  },
  deleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 22,
  },

  // === État vide ===
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7B7D8C',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 15,
    color: '#A0A0A0',
    textAlign: 'center',
    lineHeight: 22,
  },
});