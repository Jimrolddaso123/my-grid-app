import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [numInput, setNumInput] = useState('10'); 
  const [gridSize, setGridSize] = useState(10);   
  const [selected, setSelected] = useState(null);
  const [neighbors, setNeighbors] = useState([]);

  const handlePress = (index) => {
    setSelected(index);
    const n = gridSize;
    const r = Math.floor(index / n);
    const c = index % n;
    let found = [];
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (i === 0 && j === 0) continue; 
        let nr = r + i;
        let nc = c + j;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
          found.push(nr * n + nc);
        }
      }
    }
    setNeighbors(found);
  };

  const regenerateGrid = () => {
    const newSize = parseInt(numInput);
    if (!isNaN(newSize) && newSize > 0) {
      setGridSize(newSize);
      setSelected(null);
      setNeighbors([]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Grid Activity</Text>
      
      <View style={styles.gridWrapper}>
        <View style={[styles.grid, { width: gridSize * 35 }]}>
          {Array.from({ length: gridSize * gridSize }).map((_, i) => (
            <TouchableOpacity 
              key={i} 
              style={[
                styles.cell, 
                selected === i && styles.selectedCell, // Color if selected
                neighbors.includes(i) && styles.neighborCell // Color if neighbor
              ]} 
              onPress={() => handlePress(i)}
            >
              <Text style={styles.cellText}>{i.toString().padStart(2, '0')}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.infoArea}>
        <Text style={styles.resultText}>selected = {selected !== null ? selected : ""}</Text>
        <Text style={styles.neighborText}>{neighbors.join(', ')}</Text>
      </View>

      <View style={styles.controls}>
        <Text style={styles.label}>Enter the number of Rows and Columns:</Text>
        <TextInput 
          style={styles.input} 
          keyboardType="numeric" 
          value={numInput}
          onChangeText={setNumInput}
        />
        <TouchableOpacity style={styles.button} onPress={regenerateGrid}>
          <Text style={styles.buttonText}>REGENERATE</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#fff', paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: 20 },
  gridWrapper: { marginBottom: 20, alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 2, borderLeftWidth: 2, borderColor: '#333' },
  cell: { width: 35, height: 35, borderRightWidth: 2, borderBottomWidth: 2, borderColor: '#333', justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  
  // MGA BAG-ONG COLORS
  selectedCell: { backgroundColor: '#FFD700' }, // Gold kung gi-pindot
  neighborCell: { backgroundColor: '#ADD8E6' }, // Light Blue para sa silingan
  
  cellText: { fontSize: 12 },
  infoArea: { alignSelf: 'flex-start', marginBottom: 30 },
  resultText: { fontSize: 16, fontWeight: 'bold' },
  neighborText: { fontSize: 16, color: '#00008B' },
  label: { marginBottom: 5 },
  input: { borderWidth: 1, width: 300, padding: 10, marginVertical: 10, textAlign: 'center', borderRadius: 8 },
  button: { backgroundColor: '#4A90E2', padding: 15, width: 300, alignItems: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});