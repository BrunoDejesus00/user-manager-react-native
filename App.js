import { useEffect, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  View,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [nome, setNome] = useState('');
  const [busca, setBusca] = useState('');
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditando, setUsuarioEditando] = useState(null);

  function adicionarUsuario() {
  if (nome.trim() === '') {
    return;
  }

  if (usuarioEditando) {
    const listaAtualizada = usuarios.map((usuario) =>
      usuario.id === usuarioEditando
        ? { ...usuario, nome: nome }
        : usuario
    );

    setUsuarios(listaAtualizada);

    salvarUsuarios(listaAtualizada);

    setUsuarioEditando(null);
  } else {
    const novoUsuario = {
      id: Date.now().toString(),
      nome: nome,
    };

    const novaLista = [...usuarios, novoUsuario];

    setUsuarios(novaLista);

    salvarUsuarios(novaLista);
  }

  setNome('');
}
  function removerUsuario(id) {

      if (window.confirm("Tem certeza que deseja excluir este usuário?")) {

        const novaLista = usuarios.filter(
          (usuario) => usuario.id !== id
        );

        setUsuarios(novaLista);

        salvarUsuarios(novaLista);
      }
  }
  function editarUsuario(usuario) {
    setUsuarioEditando(usuario.id);
    setNome(usuario.nome);
  }

  async function salvarUsuarios(lista) {
    await AsyncStorage.setItem(
      'usuarios',
       JSON.stringify(lista)
      );
  }

  const usuriosFiltrados = usuarios.filter((usuario) =>
    usuario.nome.toLowerCase().includes(busca.toLowerCase())
  );
  useEffect(() => {
    async function carregarUsuarios() {
      const dados = await AsyncStorage.getItem(
        'usuarios'
      );

      if (dados) {
        setUsuarios(JSON.parse(dados));
      }
    }

    carregarUsuarios();
  }, []);

  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>User Manager</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite um nome"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={adicionarUsuario}
      >
        <Text style={styles.buttonText}>
          {usuarioEditando ? 'Editar' : 'Cadastrar'}
        </Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Buscar usuário"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={usuriosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>
              {item.nome}
            </Text>

            <TouchableOpacity
              style={styles.deleteButton} 
              onPress={() => removerUsuario(item.id)}
            >
              <Text style={styles.deleteButtonText}>
                Excluir
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.editButton} 
              onPress={() => editarUsuario(item)}
            >
              <Text style={styles.editButtonText}>
                Editar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardText: {
    fontSize: 18,
  },

  deleteButton: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  editButton: {
    backgroundColor: '#007aff',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});