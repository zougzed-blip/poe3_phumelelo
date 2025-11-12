import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { useMenu } from '../context/MenuContext';
import { Course } from '../types';

const COURSES: Course[] = ['Appetizers', 'Main Courses', 'Desserts', 'Beverages'];

export default function AddItemScreen({ navigation }: any) {
  const { addItem } = useMenu();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('Main Courses');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    // Réinitialiser les messages
    setError('');
    setSuccess(false);

    // Validation
    if (!name.trim() || !description.trim() || !price.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (isNaN(parseFloat(price)) || parseFloat(price) <= 0) {
      setError('Please enter a valid price greater than 0');
      return;
    }

    // Ajouter l'item
    addItem({ 
      name: name.trim(), 
      description: description.trim(), 
      course,
      price: parseFloat(price).toFixed(2),
    });

    // Afficher le message de succès
    setSuccess(true);
    
    // Réinitialiser le formulaire
    setName('');
    setDescription('');
    setPrice('');
    setCourse('Main Courses');

    // Retirer le message après 3 secondes
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  const isFormValid = name.trim() && description.trim() && price.trim() && !isNaN(parseFloat(price));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Add a New Dish 🍽️</Text>
          <Text style={styles.subtitle}>Show off your culinary creativity</Text>
          
          {/* Message de succès */}
          {success && (
            <View style={styles.successMessage}>
              <Text style={styles.successText}>✓ Dish added successfully!</Text>
            </View>
          )}

          {/* Message d'erreur */}
          {error ? (
            <View style={styles.errorMessage}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          
          {/* Dish Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dish Name</Text>
            <TextInput 
              placeholder="Ex: Pasta Primavera" 
              value={name} 
              onChangeText={(text) => {
                setName(text);
                setError('');
              }} 
              style={styles.input} 
              placeholderTextColor="#A08CD9"
            />
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput 
              placeholder="Describe your dish..." 
              value={description} 
              onChangeText={(text) => {
                setDescription(text);
                setError('');
              }} 
              style={[styles.input, styles.textArea]} 
              multiline
              numberOfLines={4}
              placeholderTextColor="#A08CD9"
            />
          </View>

          {/* Course Type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Course Type</Text>
            <View style={styles.courseGrid}>
              {COURSES.map((courseOption) => (
                <TouchableOpacity
                  key={courseOption}
                  style={[
                    styles.courseOption,
                    course === courseOption && styles.courseOptionSelected
                  ]}
                  onPress={() => setCourse(courseOption)}
                >
                  <Text style={[
                    styles.courseText,
                    course === courseOption && styles.courseTextSelected
                  ]}>
                    {courseOption}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Price (R)</Text>
            <TextInput 
              placeholder="0.00" 
              value={price} 
              onChangeText={(text) => {
                setPrice(text);
                setError('');
              }} 
              style={styles.input} 
              keyboardType="decimal-pad"
              placeholderTextColor="#A08CD9"
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.saveButton, !isFormValid && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={!isFormValid}
            >
              <Text style={styles.saveButtonText}>Add to Menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F6F4FB',
  },
  scrollView: { flex: 1 },
  formContainer: {
    backgroundColor: '#FFF',
    margin: 20,
    padding: 25,
    borderRadius: 25,
    shadowColor: '#8A2BE2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#6A0DAD',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 20,
  },
  successMessage: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  successText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  errorMessage: {
    backgroundColor: '#FF6B6B',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6A0DAD',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#CBB9F2',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F9F6FF',
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  courseOption: {
    width: '48%',
    padding: 13,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: '#EFE6FF',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  courseOptionSelected: {
    backgroundColor: '#6A0DAD',
    borderColor: '#4B0082',
  },
  courseText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6A0DAD',
    textAlign: 'center',
  },
  courseTextSelected: {
    color: '#FFF',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#B79EEB',
    marginRight: 10,
    alignItems: 'center',
  },
  saveButton: {
    flex: 2,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#6A0DAD',
    marginLeft: 10,
    alignItems: 'center',
    shadowColor: '#6A0DAD',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  saveButtonDisabled: {
    backgroundColor: '#C8A9F3',
  },
  cancelButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});