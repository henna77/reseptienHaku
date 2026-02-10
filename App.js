import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, FlatList, Image } from "react-native";

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [meals, setMeals] = useState([]);

  const handleFetch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`)
      .then(response => {
        if (!response.ok) {
          throw new Error("Error in fetch:" + response.statusText);
        }
        return response.json()
      })
      .then(data => setMeals(data.meals))
      .catch(err => console.error(err));
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={{ fontSize: 18, width: 200 }}
        placeholder='keyword'
        value={keyword}
        onChangeText={text => setKeyword(text)}
      />
      <Button title="Find" onPress={handleFetch} />
      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) =>
          <View style={styles.item}>
            <Text>{item.strMeal}</Text>
            <Image source={{ uri: item.strMealThumb }}
              style={{ width: 100, height: 100 }} />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 50,
    flex: 1,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#505050',
  },
});
