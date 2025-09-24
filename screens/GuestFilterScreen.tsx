import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList
} from 'react-native';
import { GuestFilterScreenProps, MenuItem } from './types';

const GuestFilterScreen: React.FC<GuestFilterScreenProps> = ({ menuItems }) => {
    const [selectedCourse, setSelectedCourse] = useState<string>('All');
    const courses = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

    const filteredItems: MenuItem[] = selectedCourse === 'All'
    ? menuItems
    : menuItems.filter(item => item.course === selectedCourse);

    const renderFilterButton = (course: string) => (
        <TouchableOpacity
        key={course}
        style={[
            styles.filterButton,
            selectedCourse === course && styles.filterButtonSelected
        ]}
        onPress={() => setSelectedCourse(course)}
        >
        <Text style={[
            styles.filterButtonText,
            selectedCourse === course && styles.filterButtonTextSelected
        ]}>
        {course}
        </Text>
        </TouchableOpacity>
    );

    const renderMenuItem = ({ item }: { item: MenuItem }) => (
        <View style={styles.menuItem}>
        <Text style={styles.dishName}>{item.dishName}</Text>
        <Text style={styles.course}>{item.course}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Filter by Course</Text>

        <View style={styles.filterContainer}>
        {courses.map(renderFilterButton)}
        </View>

        <Text style={styles.resultsText}>
        Showing {filteredItems.length} item(s) for {selectedCourse}
        </Text>

        <FlatList
        data={filteredItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderMenuItem}
        ListEmptyComponent={
            <Text style={styles.emptyText}>No items found for this course.</Text>
        }
        />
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
    filterContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginVertical: 10,
    },
    filterButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        margin: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#3498db',
    },
    filterButtonSelected: {
        backgroundColor: '#3498db',
    },
    filterButtonText: {
        color: '#3498db',
        fontWeight: '600',
    },
    filterButtonTextSelected: {
        color: 'white',
    },
    resultsText: {
        fontSize: 16,
        textAlign: 'center',
        marginVertical: 10,
        color: '#666',
    },
    menuItem: {
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    dishName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    course: {
        fontSize: 14,
        color: '#e74c3c',
        fontWeight: '600',
        marginVertical: 2,
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginVertical: 5,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2ecc71',
    },
    emptyText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#999',
        marginTop: 50,
    },
});

export default GuestFilterScreen;
