import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [operation, setOperation] = useState('');
  const [result, setResult] = useState('');

  const handleCalculate = () => {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);
    if (isNaN(num1) || isNaN(num2)) {
      setResult('Veuillez entrer des nombres valides');
      return;
    }
    let res;
    switch (operation) {
      case '+':
        res = num1 + num2;
        break;
      case '-':
        res = num1 - num2;
        break;
      case '*':
        res = num1 * num2;
        break;
      default:
        res = 'Choisissez une opération';
    }
    setResult(res.toString());
  };

  const handleClear = () => {
    setVal1('');
    setVal2('');
    setOperation('');
    setResult('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Valeur 1"
        value={val1}
        onChangeText={setVal1}
      />
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Valeur 2"
        value={val2}
        onChangeText={setVal2}
      />

      <View style={styles.row}>
        <Pressable style={styles.opButton} onPress={() => setOperation('+')}>
          <Text style={styles.opText}>+</Text>
        </Pressable>
        <Pressable style={styles.opButton} onPress={() => setOperation('-')}>
          <Text style={styles.opText}>-</Text>
        </Pressable>
        <Pressable style={styles.opButton} onPress={() => setOperation('*')}>
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      <Pressable style={styles.calcButton} onPress={handleCalculate}>
        <Text style={styles.calcText}>Calculer</Text>
      </Pressable>

      <Text style={styles.result}>Résultat: {result}</Text>

      <Pressable style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearText}>Clear</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  input: { width: '80%', borderWidth: 1, borderColor: '#333', borderRadius: 5, margin: 5, padding: 10 },
  row: { flexDirection: 'row', marginVertical: 10 },
  opButton: { marginHorizontal: 10, padding: 10, backgroundColor: '#2196F3', borderRadius: 5 },
  opText: { color: 'white', fontSize: 20 },
  calcButton: { marginTop: 10, padding: 10, backgroundColor: '#4CAF50', borderRadius: 5 },
  calcText: { color: 'white', fontSize: 18 },
  result: { marginTop: 20, fontSize: 20 },
  clearButton: { marginTop: 10, padding: 10, backgroundColor: '#f44336', borderRadius: 5 },
  clearText: { color: 'white', fontSize: 18 },
});
