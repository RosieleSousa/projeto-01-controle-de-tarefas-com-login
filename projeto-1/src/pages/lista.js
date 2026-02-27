import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, FlatList, Image } from 'react-native';
import { useState } from 'react';

export default function Lista() {

  const [lista, setLista] = useState([]);
  const [novoItem, setNovoItem] = useState("");

  function adicionarItem() {
    if (novoItem.trim() === "") return;

    const novoObjeto = {
      id: Date.now().toString(),
      nome: novoItem,
      faltoso: false
    };

    setLista([...lista, novoObjeto]);
    setNovoItem("");
  }

  function alterarPresenca(id) {
    const novaLista = lista.map((item) =>
      item.id === id
        ? { ...item, faltoso: !item.faltoso }
        : item
    );

    setLista(novaLista);
  }

  function removerItem(id) {
    const novaLista = lista.filter((item) => item.id !== id);
    setLista(novaLista);
  }
  const tarefasConcluidas = lista.filter(item => item.faltoso).length;
  const totalTarefas = lista.length;

  return (
    <View style={{ flex: 1, padding: 20 }}>
    <Text style={styles.contador}>
  Concluídas: {tarefasConcluidas} / {totalTarefas}
</Text>
      <FlatList
  data={lista}
  keyExtractor={(item) => item.id}
  renderItem={({ item, index }) => (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => alterarPresenca(item.id)}
        style={styles.aluno}
      >
        <Text
          style={[
            styles.lista,
            item.faltoso && styles.faltoso
          ]}
        >
          {index + 1}. {item.nome}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.removerItem}
        onPress={() => removerItem(item.id)}
      >
        <Text style={styles.removerItemTexto}>Remover</Text>
      </TouchableOpacity>
    </View>
  )}
/>

      <TextInput
        style={styles.input}
        value={novoItem}
        onChangeText={setNovoItem}
        placeholder="Digite aqui o novo item"
      />

      <Button title="Inserir novo item" onPress={adicionarItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },
  lista: {
    fontSize: 18,
  },
  faltoso: {
    textDecorationLine: 'line-through',
    color: 'red',
  },
  removerItem: {
    backgroundColor: '#ff4621',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center'
  },
  removerItemTexto: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  },
  aluno: {
    flex: 1,
  },
contador: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 10,
}
});