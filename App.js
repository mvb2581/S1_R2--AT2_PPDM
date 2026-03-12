import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable,Alert }from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const salvarCadastro = () => {
    Alert.alert("Sucesso", "Registro salvo com sucesso!");
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>Cadastro de usuário</Text>

      <View style={styles.card}>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu telefone"
        />

        <Text style={styles.label}>Data de nascimento</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/AAAA"
        />

        <Pressable style={styles.button} onPress={salvarCadastro}>
          <Text style={styles.textoButton}>Salvar</Text>
        </Pressable>

      </View>

      <StatusBar style="auto" />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#18b5f9",
    alignItems: "center",
    paddingTop: 20
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20
  },

  card: {
    width: "85%",
    backgroundColor: "#e9f9fc",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    padding: 20,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,

    elevation: 5,
    alignItems: "center"
  },

  label: {
    alignSelf: "flex-start",
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "600"
  },

  input: {
    width: "95%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    padding: 10
  },

  button: {
    marginTop: 20,
    backgroundColor: "#03384b",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 6
  },

  textoButton: {
    color: "#0baef4",
    fontSize: 16,
    fontWeight: "bold"
  },
  titulo: {
  fontSize: 26,
  fontWeight: "bold",
  marginBottom: 20,
  color: "#ffffff"
}
  
});