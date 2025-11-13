import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [categoria, setCategoria] = useState('');

  const calcular = () => {
    const i = (peso / (altura * altura)).toFixed(1);
    setImc(i);
    
    if (i < 18.5) {
      setCategoria('Bajo peso');
    } else if (i < 25) {
      setCategoria('Normal');
    } else if (i < 30) {
      setCategoria('Sobrepeso');
    } else {
      setCategoria('Obesidad');
    }
  };

  const getColor = () => {
    if (imc < 18.5) return '#3498db';
    if (imc < 25) return '#2ecc71';
    if (imc < 30) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>💪 Calculadora IMC</Text>
        
        <Text style={styles.label}>Peso (kg)</Text>
        <TextInput 
          placeholder="Ej: 70" 
          value={peso}
          onChangeText={setPeso}
          keyboardType="numeric"
          style={styles.input}
        />
        
        <Text style={styles.label}>Altura (m)</Text>
        <TextInput 
          placeholder="Ej: 1.75" 
          value={altura}
          onChangeText={setAltura}
          keyboardType="numeric"
          style={styles.input}
        />
        
        <TouchableOpacity onPress={calcular} style={styles.button}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>
        
        {imc && (
          <View style={[styles.resultado, { backgroundColor: getColor() + '20' }]}>
            <Text style={[styles.imcNumero, { color: getColor() }]}>{imc}</Text>
            <Text style={[styles.categoria, { color: getColor() }]}>{categoria}</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.infoTitulo}>Referencia:</Text>
          <Text style={styles.infoTexto}>• Bajo peso: {'<'} 18.5</Text>
          <Text style={styles.infoTexto}>• Normal: 18.5 - 24.9</Text>
          <Text style={styles.infoTexto}>• Sobrepeso: 25 - 29.9</Text>
          <Text style={styles.infoTexto}>• Obesidad: ≥ 30</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#667eea',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#667eea',
    padding: 16,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultado: {
    marginTop: 25,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  imcNumero: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  categoria: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 5,
  },
  info: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  infoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  infoTexto: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});