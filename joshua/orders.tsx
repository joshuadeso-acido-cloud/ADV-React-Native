import { useState } from "react";
import { Alert, FlatList, Image, Text, TextInput, TouchableOpacity, View } from "react-native";

const Orders = () => {
  const [searchText, setSearchText] = useState("");

  const pizzaData = [
    {
      id: "1",
      name: "Margherita Pizza",
      image: "https://cdn.loveandlemons.com/wp-content/uploads/opengraph/2023/07/margherita-pizza-recipe.jpg",
    },
    {
      id: "2",
      name: "Pepperoni Pizza",
      image: "https://cdn.uengage.io/uploads/5/image-579987-1715686804.png",
    },
    {
      id: "3",
      name: "Veggie Pizza",
      image: "https://www.tasteofhome.com/wp-content/uploads/2025/06/Grilled-Veggie-Pizza_EXPS_FT25_48960_AC_0611_1.jpg",
    },
  ];

  const filteredPizzas = pizzaData.filter((pizza) =>
    pizza.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => Alert.alert(`You selected: ${item.name}`)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: 60, height: 60, marginRight: 15 }}
      />
      <Text style={{ fontSize: 16 }}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ padding: 15, flex: 1 }}>
      <TextInput
        placeholder="Search pizza..."
        value={searchText}
        onChangeText={setSearchText}
        style={{
          borderWidth: 1,
          padding: 8,
          borderRadius: 5,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Pizza Orders
      </Text>

      <FlatList
        data={filteredPizzas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default Orders;