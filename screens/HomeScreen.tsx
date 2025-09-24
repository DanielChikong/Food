import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    ScrollView
} from 'react-native';
import { HomeScreenProps } from './types';

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, menuItems }) => {
    const courses = ['Starters', 'Mains', 'Desserts', 'Drinks'];

    const calculateAveragePrice = (course: string): string => {
        const courseItems = menuItems.filter(item => item.course === course);
        if (courseItems.length === 0) return '0.00';
        const total = courseItems.reduce((sum, item) => sum + item.price, 0);
        return (total / courseItems.length).toFixed(2);
    };

    const renderMenuItem = ({ item }: { item: MenuItem }) => (
        <View style={styles.menuItem}>
        <Text style={styles.dishName}>{item.dishName}</Text>
        <Text style={styles.course}>{item.course}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </View>
    );

    const renderAveragePrice = (course: string) => (
        <View key={course} style={styles.averageItem}>
        <Text style={styles.courseName}>{course}</Text>
        <Text style={styles.averagePrice}>${calculateAveragePrice(course)}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Christoffel's Menu</Text>

        <View style={styles.statsContainer}>
        <Text style={styles.totalItems}>Total Items: {menuItems.length}</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.averageContainer}>
        {courses.map(renderAveragePrice)}
        </ScrollView>
        </View>

        <FlatList
        data={menuItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderMenuItem}
        ListEmptyComponent={
            <Text style={styles.emptyText}>No menu items available. Add some dishes!</Text>
        }
        />

        <View style={styles.buttonContainer}>
        <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ManageMenu')}
        >
        <Text style={styles.buttonText}>Manage Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('GuestFilter')}
        >
        <Text style={styles.buttonText}>Filter by Course</Text>
        </TouchableOpacity>
        </View>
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
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: '#333',
    },
    statsContainer: {
        marginBottom: 20,
    },
    totalItems: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
    },
    averageContainer: {
        flexDirection: 'row',
    },
    averageItem: {
        backgroundColor: 'white',
        padding: 10,
        marginRight: 10,
        borderRadius: 8,
        minWidth: 100,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    courseName: {
        fontSize: 12,
        color: '#666',
    },
    averagePrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2ecc71',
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
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 20,
    },
    button: {
        backgroundColor: '#3498db',
        padding: 15,
        borderRadius: 8,
        minWidth: 150,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default HomeScreen;
