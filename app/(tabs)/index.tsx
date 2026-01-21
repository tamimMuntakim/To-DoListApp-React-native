import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  const [text, setText] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [isRemoveOnClick, setIsRemoveOnClick] = useState(false);

  const addItemToList = () => {
    if (text.trim()) {
      setItems([...items, text]);
      setText(''); // Clear the text area
    }
  };

  const handleItemPress = (item: string) => {
    if (isRemoveOnClick) {
      setItems(items.filter((i) => i !== item));
      setCompletedItems([...completedItems, item]);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.textArea}
        placeholder="Enter text here"
        value={text}
        onChangeText={setText}
      />
      <Button title="Add to List" onPress={addItemToList} />
      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={[styles.checkbox, isRemoveOnClick && styles.checked]}
          onPress={() => setIsRemoveOnClick(!isRemoveOnClick)}
        />
        <Text>Enable Remove on Click</Text>
      </View>
      <Text style={styles.sectionTitle}>To-Do List</Text>
      <FlatList
        data={items}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleItemPress(item)}>
            <Text style={styles.listItem}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <Text style={styles.sectionTitle}>Completed Tasks</Text>
      <FlatList
        data={completedItems}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.completedItem}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    marginTop: 80,
    height: 80,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 8,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#000',
    marginRight: 8,
  },
  checked: {
    backgroundColor: '#000',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  listItem: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  completedItem: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});