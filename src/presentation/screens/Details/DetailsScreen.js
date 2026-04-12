import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { toggleSaveItem } from "../../../store/cartSlice";

const DetailsScreen = ({ route, navigation }) => {
    const { item } = route.params;
    const dispatch = useDispatch();
    const savedItems = useSelector((state) => state.cart.savedItems);
    const isSaved = savedItems.some((i) => i.id === item.id);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.topBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backArrow}>‹</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.saveButton, isSaved && styles.saveButtonActive]}
                    onPress={() => dispatch(toggleSaveItem(item))}
                >
                    <Text style={styles.saveIcon}>★</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.heroRow}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Image source={{ uri: item.image }} style={styles.heroImage} />
            </View>

            <Text style={styles.price}>${item.price.toFixed(2)}</Text>

            <View style={styles.detailsBlock}>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Size</Text>
                    <Text style={styles.detailValue}>{item.size}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Crust</Text>
                    <Text style={styles.detailValue}>{item.crust}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Delivery in</Text>
                    <Text style={styles.detailValue}>{item.deliveryTime}</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Ingredients</Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.ingredientsRow}
            >
                {item.ingredients.map((uri, index) => (
                    <View key={index} style={styles.ingredientCard}>
                        <Image source={{ uri }} style={styles.ingredientImage} />
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity style={styles.orderButton}>
                <Text style={styles.orderButtonText}>Place an order  ›</Text>
            </TouchableOpacity>

            <View style={{ height: 30 }} />
        </ScrollView>
    );
};

const PRIMARY = "#F5C842";

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#F5F5F5", paddingHorizontal: 20 },
    topBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 50,
        marginBottom: 20,
    },
    backButton: {
        backgroundColor: "#fff",
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
    },
    backArrow: { fontSize: 26, color: "#333", lineHeight: 30 },
    saveButton: {
        backgroundColor: "#fff",
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
    },
    saveButtonActive: { backgroundColor: PRIMARY },
    saveIcon: { fontSize: 20, color: "#333" },
    heroRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    itemName: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1a1a1a",
        flex: 1,
        paddingRight: 10,
    },
    heroImage: { width: 160, height: 160, borderRadius: 16 },
    price: { fontSize: 28, fontWeight: "bold", color: PRIMARY, marginBottom: 24 },
    detailsBlock: { marginBottom: 28 },
    detailRow: { marginBottom: 14 },
    detailLabel: { fontSize: 13, color: "#aaa", marginBottom: 2 },
    detailValue: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
    sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#1a1a1a", marginBottom: 14 },
    ingredientsRow: { marginBottom: 32 },
    ingredientCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 8,
        marginRight: 12,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    ingredientImage: { width: 72, height: 72, borderRadius: 10 },
    orderButton: {
        backgroundColor: PRIMARY,
        borderRadius: 30,
        height: 56,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,
    },
    orderButtonText: { fontSize: 17, fontWeight: "bold", color: "#1a1a1a" },
});

export default DetailsScreen;