// Importa o React e o recurso useState
// useState serve para guardar valores que podem mudar
import React, { useState } from 'react';

// Importa componentes prontos do React Native
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

// Função principal do aplicativo
export default function App() {

  // Variável que guarda o primeiro número digitado
  const [numero1, setNumero1] = useState("");

  // Variável que guarda o segundo número digitado
  const [numero2, setNumero2] = useState("");

  // Variável que guarda o resultado da soma
  const [resultado, setResultado] = useState(0);

  // Função que será executada quando o botão for clicado
  function somar() {

    // Converte o texto digitado em número
    let n1 = Number(numero1);
    let n2 = Number(numero2);

    // Soma os dois números
    let soma = n1 + n2;

    // Guarda o resultado na variável "resultado"
    setResultado(soma);
  }

  // O que será mostrado na tela do aplicativo
  return (

    <View style={styles.container}>

      {/* Título do aplicativo */}
      <Text style={styles.titulo}>
        Somar Dois Números
      </Text>

      {/* Campo para digitar o primeiro número */}
      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />

      {/* Campo para digitar o segundo número */}
      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      {/* Botão que chama a função somar */}
      <Button
        title="Somar"
        onPress={somar}
      />

      {/* Mostra o resultado da soma */}
      <Text style={styles.resultado}>
        Resultado: {resultado}
      </Text>

    </View>
  );
}

// Área de estilos (aparência do aplicativo)
const styles = StyleSheet.create({

  // Estilo da tela principal
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff"
  },

  // Estilo do título
  titulo: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20
  },

  // Estilo das caixas de texto
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  },

  // Estilo do resultado
  resultado: {
    marginTop: 20,
    fontSize: 20,
    textAlign: "center"
  }

});