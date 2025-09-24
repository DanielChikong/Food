import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    FlatList,
    Alert,
    Modal
} from 'react-native';
import { ManageMenuScreenProps, MenuItem } from './types';

const ManageMenuScreen: React.FC<ManageMenuScreenProps> = ({ menuItems, setMenuItems }) => {
    const [dishName, setDishName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [course, setCourse] = useState<string>('Starters');
    const [price, setPrice] = useState<string>('');
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isEditModalVisible, setIsEditModalVisible] = useState<boolean>(false);

    const courses = ['Starters', 'Mains', 'Desserts', 'Drinks'];

    const resetForm = (): void => {
        setDishName('');
        setDescription('');
        setCourse('Starters');
        setPrice('');
        setEditingIndex(null);
        setIsEditModalVisible(false);
    };

    const validateForm = (): boolean => {
        if (!dishName.trim() || !description.trim() || !price.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return false;
        }

        const priceValue = parseFloat(price);
        if (isNaN(priceValue) || priceValue <= 0) {
            Alert.alert('Error', 'Please enter a valid price');
            return false;
        }

        return true;
    };

    const addMenuItem = (): void => {
        if (!validateForm()) return;

        const newItem: MenuItem = {
            dishName: dishName.trim(),
            description: description.trim(),
            course,
            price: parseFloat(price),
        };

        setMenuItems([...menuItems, newItem]);
        resetForm();
        Alert.alert('Success', 'Menu item added successfully!');
    };

    const editMenuItem = (index: number): void => {
        const item = menuItems[index];
        setDishName(item.dishName);
        setDescription(item.description);
        setCourse(item.course);
        setPrice(item.price.toString());
        setEditingIndex(index);
        setIsEditModalVisible(true);
    };

    const updateMenuItem = (): void => {
        if (!validateForm()) return;

        const updatedItem: MenuItem = {
            dishName: dishName.trim(),
            description: description.trim(),
            course,
            price: parseFloat(price),
        };

        const updatedItems = [...menuItems];
        if (editingIndex !== null) {
            updatedItems[editingIndex] = updatedItem;
            setMenuItems(updatedItems);
        }

        resetForm();
        Alert.alert('Success', 'Menu item updated successfully!');
    };

    const removeMenuItem = (index: number): void => {
        Alert.alert(
            'Confirm Removal',
            'Are you sure you want to remove this item?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: () => {
                        const updatedItems = menuItems.filter((_, i) => i !== index);
                        setMenuItems(updatedItems);
                        if (editingIndex === index) {
                            resetForm();
                        }
                    }
                }
            ]
        );
    };

    const cancelEdit = (): void => {
        resetForm();
    };

    const renderCourseButton = (courseOption: string) => (
        <TouchableOpacity
        key={courseOption}
        style={[
            styles.courseButton,
            course === courseOption && styles.courseButtonSelected
        ]}
        onPress={() => setCourse(courseOption)}
        >
        <Text style={[
            styles.courseButtonText,
            course === courseOption && styles.courseButtonTextSelected
        ]}>
        {courseOption}
        </Text>
        </TouchableOpacity>
    );

    const renderMenuItem = ({ item, index }: { item: MenuItem; index: number }) => (
        <View style={[
            styles.menuItem,
            editingIndex === index && styles.menuItemEditing
        ]}>
        <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.dishName}</Text>
        <Text style={styles.itemCourse}>{item.course}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
        </View>
        <View style={styles.itemActions}>
        <TouchableOpacity
        style={[styles.actionButton, styles.editButton]}
        onPress={() => editMenuItem(index)}
        >
        <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
        style={[styles.actionButton, styles.removeButton]}
        onPress={() => removeMenuItem(index)}
        >
        <Text style={styles.actionButtonText}>Remove</Text>
        </TouchableOpacity>
        </View>
        </View>
    );

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Manage Menu Items</Text>

        {/* Add/Edit Form */}
        <View style={styles.formContainer}>
        <Text style={styles.formTitle}>
        {editingIndex !== null ? 'Edit Menu Item' : 'Add New Menu Item'}
        </Text>

        <TextInput
        style={styles.input}
        placeholder="Dish Name"
        value={dishName}
        onChangeText={setDishName}
        />

        <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
        />

        <Text style={styles.label}>Select Course:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseContainer}>
        {courses.map(renderCourseButton)}
        </ScrollView>

        <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        />

        <View style={styles.formButtonContainer}>
        {editingIndex !== null ? (
            <>
            <TouchableOpacity style={[styles.formButton, styles.updateButton]} onPress={updateMenuItem}>
            <Text style={styles.formButtonText}>Update Item</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.formButton, styles.cancelButton]} onPress={cancelEdit}>
            <Text style={styles.formButtonText}>Cancel</Text>
            </TouchableOpacity>
            </>
        ) : (
            <TouchableOpacity style={[styles.formButton, styles.addButton]} onPress={addMenuItem}>
            <Text style={styles.formButtonText}>Add to Menu</Text>
            </TouchableOpacity>
        )}
        </View>
        </View>

        {/* Menu Items List */}
        <Text style={styles.subtitle}>Current Menu Items ({menuItems.length})</Text>

        <FlatList
        data={menuItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderMenuItem}
        ListEmptyComponent={
            <Text style={styles.emptyText}>No menu items added yet.</Text>
        }
        />

        {/* Edit Modal */}
        <Modal
        visible={isEditModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={cancelEdit}
        >
        <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
        <Text style={styles.modalTitle}>Edit Menu Item</Text>
        <TouchableOpacity onPress={cancelEdit} style={styles.closeButton}>
        <Text style={styles.closeButtonText}>×</Text>
        </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent}>
        <TextInput
        style={styles.input}
        placeholder="Dish Name"
        value={dishName}
        onChangeText={setDishName}
        />

        <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
        />

        <Text style={styles.label}>Select Course:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseContainer}>
        {courses.map(renderCourseButton)}
        </ScrollView>

        <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        />

        <View style={styles.modalButtonContainer}>
        <TouchableOpacity style={[styles.formButton, styles.updateButton]} onPress={updateMenuItem}>
        <Text style={styles.formButtonText}>Update Item</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.formButton, styles.cancelButton]} onPress={cancelEdit}>
        <Text style={styles.formButtonText}>Cancel</Text>
        </TouchableOpacity>
        </View>
        </ScrollView>
        </View>
        </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    formContainer: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    formTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    input: {
        backgroundColor: '#f9f9f9',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5,
    },
    courseContainer: {
        flexDirection: 'row',
        marginVertical: 10,
    },
    courseButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginRight: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#3498db',
    },
    courseButtonSelected: {
        backgroundColor: '#3498db',
    },
    courseButtonText: {
        color: '#3498db',
        fontWeight: '600',
    },
    courseButtonTextSelected: {
        color: 'white',
    },
    formButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    formButton: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    addButton: {
        backgroundColor: '#2ecc71',
    },
    updateButton: {
        backgroundColor: '#3498db',
    },
    cancelButton: {
        backgroundColor: '#95a5a6',
    },
    formButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    menuItem: {
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    menuItemEditing: {
        borderColor: '#3498db',
        borderWidth: 2,
        backgroundColor: '#f0f8ff',
    },
    itemInfo: {
        flex: 2,
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemCourse: {
        fontSize: 14,
        color: '#e74c3c',
        fontWeight: '600',
    },
    itemDescription: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2ecc71',
        marginTop: 5,
    },
    itemActions: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    actionButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 5,
        marginLeft: 5,
        minWidth: 60,
        alignItems: 'center',
    },
    editButton: {
        backgroundColor: '#f39c12',
    },
    removeButton: {
        backgroundColor: '#e74c3c',
    },
    actionButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    emptyText: {
        textAlign: 'center',
        color: '#999',
        marginTop: 20,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'white',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 5,
    },
    closeButtonText: {
        fontSize: 24,
        color: '#666',
    },
    modalContent: {
        flex: 1,
        padding: 20,
    },
    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
});

export default ManageMenuScreen;
