import React, { useState } from "react";
import {
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { categories, foodItems } from "../../../data/foodData";
import { toggleSaveItem } from "../../../store/cartSlice";

const HomeScreen = ({ navigation }) => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [search, setSearch] = useState("");

    const dispatch = useDispatch();
    const savedItems = useSelector((state) => state.cart.savedItems);

    const isSaved = (id) => savedItems.some((item) => item.id === id);

    const filteredItems = foodItems.filter((item) => {
        const matchCategory = selectedCategory
            ? item.category === selectedCategory
            : true;
        const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
        return matchCategory && matchSearch;
    });

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Image
                    source={{ uri: "https://i.pravatar.cc/100" }}
                    style={styles.avatar}
                />
                <Text style={styles.menuIcon}>☰</Text>
            </View>

            <Text style={styles.subtitle}>Food</Text>
            <Text style={styles.title}>Delivery</Text>

            <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search..."
                    value={search}
                    onChangeText={setSearch}
                    placeholderTextColor="#aaa"
                />
            </View>

            <Text style={styles.sectionTitle}>Categories</Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoriesRow}
            >
                {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.name;
                    return (
                        <TouchableOpacity
                            key={cat.id}
                            style={[styles.categoryCard, isSelected && styles.categoryCardActive]}
                            onPress={() => setSelectedCategory(isSelected ? null : cat.name)}
                        >
                            <Text style={styles.categoryIcon}>{cat.icon}</Text>
                            <Text style={[styles.categoryName, isSelected && styles.categoryNameActive]}>
                                {cat.name}
                            </Text>
                            <View style={[styles.categoryArrow, isSelected && styles.categoryArrowActive]}>
                                <Text style={styles.categoryArrowText}>›</Text>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            <Text style={styles.sectionTitle}>Popular</Text>
            <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate("Details", { item })}
                        activeOpacity={0.9}
                    >
                        <Text style={styles.badge}>👑 {item.badge}</Text>
                        <View style={styles.cardRow}>
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardName}>{item.name}</Text>
                                <Text style={styles.cardWeight}>Weight {item.weight}</Text>
                                <View style={styles.cardBottom}>
                                    <TouchableOpacity
                                        style={[styles.addButton, isSaved(item.id) && styles.addButtonSaved]}
                                        onPress={() => dispatch(toggleSaveItem(item))}
                                    >
                                        <Text style={styles.addButtonText}>
                                            {isSaved(item.id) ? "✓" : "+"}
                                        </Text>
                                    </TouchableOpacity>
                                    <Text style={styles.rating}>⭐ {item.rating.toFixed(1)}</Text>
                                </View>
                            </View>
                            <Image source={{ uri: item.image }} style={styles.cardImage} />
                        </View>
                    </TouchableOpacity>
                )}
            />
            <View style={{ height: 30 }} />
        </ScrollView>
    );
};

const PRIMARY = "#F5C842";
const GRAY = "#888";

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#F5F5F5", paddingHorizontal: 20 },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 50,
        marginBottom: 16,
    },
    avatar: { width: 44, height: 44, borderRadius: 22 },
    menuIcon: { fontSize: 22, color: "#333" },
    subtitle: { fontSize: 14, color: GRAY },
    title: { fontSize: 32, fontWeight: "bold", color: "#1a1a1a", marginBottom: 20 },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingHorizontal: 14,
        marginBottom: 24,
        height: 48,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    searchIcon: { fontSize: 16, marginRight: 8 },
    searchInput: { flex: 1, fontSize: 15, color: "#333" },
    sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#1a1a1a", marginBottom: 14 },
    categoriesRow: { marginBottom: 24 },
    categoryCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 14,
        marginRight: 12,
        alignItems: "center",
        width: 100,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    categoryCardActive: { backgroundColor: PRIMARY },
    categoryIcon: { fontSize: 32, marginBottom: 6 },
    categoryName: { fontSize: 13, color: "#333", fontWeight: "500", marginBottom: 10 },
    categoryNameActive: { color: "#fff" },
    categoryArrow: {
        backgroundColor: PRIMARY,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    categoryArrowActive: { backgroundColor: "#fff" },
    categoryArrowText: { color: "#333", fontSize: 18, fontWeight: "bold" },
    card: {
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    badge: { fontSize: 12, color: PRIMARY, fontWeight: "600", marginBottom: 8 },
    cardRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    cardInfo: { flex: 1, paddingRight: 10 },
    cardName: { fontSize: 16, fontWeight: "bold", color: "#1a1a1a", marginBottom: 4 },
    cardWeight: { fontSize: 13, color: GRAY, marginBottom: 12 },
    cardBottom: { flexDirection: "row", alignItems: "center", gap: 14 },
    addButton: {
        backgroundColor: PRIMARY,
        width: 60,
        height: 38,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    addButtonSaved: { backgroundColor: "#4CAF50" },
    addButtonText: { fontSize: 20, color: "#fff", fontWeight: "bold" },
    rating: { fontSize: 14, color: "#555", fontWeight: "500" },
    cardImage: { width: 110, height: 110, borderRadius: 12 },
});

export default HomeScreen;