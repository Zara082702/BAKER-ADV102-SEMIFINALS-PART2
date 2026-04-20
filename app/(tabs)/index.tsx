import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';


interface CellData {
  isBomb: boolean;
  neighborCount: number;
}

const App = () => {
  const [numRowsCols, setNumRowsCols] = useState<number>(10);
  const [numBombs, setNumBombs] = useState<number>(20); 
  const [inputSize, setInputSize] = useState<string>('10');
  const [inputBombs, setInputBombs] = useState<string>('20');
  const [grid, setGrid] = useState<CellData[]>([]);

  const generateMinesweeperBoard = (size: number, bombsCount: number): CellData[] => {
    let newGrid: CellData[] = Array.from({ length: size * size }, () => ({
      isBomb: false,
      neighborCount: 0,
    }));

    let placedBombs = 0;
    while (placedBombs < Math.min(bombsCount, size * size)) {
      const randomIndex = Math.floor(Math.random() * newGrid.length);
      if (!newGrid[randomIndex].isBomb) {
        newGrid[randomIndex].isBomb = true;
        placedBombs++;
      }
    }

    
    for (let i = 0; i < newGrid.length; i++) {
      if (newGrid[i].isBomb) continue;

      const row = Math.floor(i / size);
      const col = i % size;
      let count = 0;

      
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const newRow = row + dr;
          const newCol = col + dc;

          if (newRow >= 0 && newRow < size && newCol >= 0 && newCol < size) {
            const neighborIndex = newRow * size + newCol;
            if (newGrid[neighborIndex].isBomb) {
              count++;
            }
          }
        }
      }
      newGrid[i].neighborCount = count;
    }
    return newGrid;
  };

  const handleRegenerate = () => {
    const newSize = parseInt(inputSize, 10);
    const newBombCount = parseInt(inputBombs, 10);
    
    if (!isNaN(newSize) && newSize > 0) {
      setNumRowsCols(newSize);
      setNumBombs(newBombCount);
      setGrid(generateMinesweeperBoard(newSize, newBombCount));
    }
  };

  useEffect(() => {
    setGrid(generateMinesweeperBoard(numRowsCols, numBombs));
  }, []);

  const cellSize = 40; 

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.appContainer}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={styles.appHeader}>
            <Text style={styles.appTitle}>Baker Semi Finals Part 2 ADV102</Text>
          </View>

          <View style={styles.mainContent}>
            <ScrollView centerContent contentContainerStyle={styles.gridOuterContainer}>
              <View
                style={[
                  styles.gridContainer,
                  { width: numRowsCols * cellSize },
                ]}>
                {grid.map((cell, index) => (
                  <View
                    key={index}
                    style={[styles.cell, { width: cellSize, height: cellSize }]}>
                    <Text style={styles.cellText}>
                      {cell.isBomb ? '💣' : cell.neighborCount > 0 ? cell.neighborCount : ''}
                    </Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            <View style={styles.controlSection}>
              <Text style={styles.controlLabel}>Enter number of Row and Columns:</Text>
              <TextInput
                style={styles.inputBox}
                keyboardType="numeric"
                value={inputSize}
                onChangeText={setInputSize}
              />

              <Text style={styles.controlLabel}>Enter number of Bombs:</Text>
              <TextInput
                style={styles.inputBox}
                keyboardType="numeric"
                value={inputBombs}
                onChangeText={setInputBombs}
              />

              <TouchableOpacity style={styles.button} onPress={handleRegenerate}>
                <Text style={styles.buttonText}>REGENERATE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#f157ff',
  },
  appHeader: {
    height: 50,
    backgroundColor: '#f593fa',
    justifyContent: 'center',
    paddingHorizontal: 15,
    elevation: 2,
  },
  appTitle: {
    fontSize: 20,
    fontFamily: 'Chalkboard SE',
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
  },
  gridOuterContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 13,
    borderColor: '#3d0d3b',
    backgroundColor: 'white',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  cellText: {
    fontSize: 14,
    fontWeight: '600',
  },
  controlSection: {
    padding: 20,
    backgroundColor: '#f4b8fc',
  },
  controlLabel: {
    fontSize: 16,
    marginBottom: 5,
  },
  inputBox: {
    backgroundColor: '#ff84ea',
    height: 40,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#999999',
    textAlign: 'center',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#502752',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Chalkboard SE',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default App;