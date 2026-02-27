import { StyleSheet, Text, View, Button, TextInput, Image } from 'react-native';
import { useState } from 'react';
import { Card } from 'react-native-paper';
import Lista from './lista';

export default function Login() {
  const [verificador, setVerificador] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  const usuarioCorreto = 'ryo';
  const senhaCorreta = 'gojo';

  function verificaUsuario() {
    if (usuario === usuarioCorreto && senha === senhaCorreta) {
      setVerificador(true);
    } else {
      alert("Usuário ou senha incorretos");
    }
  }

  function removerUsuario() {
    setVerificador(false);
    setUsuario('');
    setSenha('');
  }

  return (
    <View style={styles.container}>
      {verificador ? (
        <View style={styles.areaLogada}>
          <Card style={styles.card}>
          <Image
        source={require('../../assets/h4to.jpg')}
        style={styles.avatar2}/>

            <Text style={styles.bemVindo}>
              Seja bem-vindo, {usuario}!
            </Text>
            <Button title="Logout" onPress={removerUsuario} />
          </Card>

          <Lista />
        </View>
      ) : (
        <View style={styles.loginBox}>
          <Text style={styles.titulo}>Login</Text>
      <Image
        source={require('../../assets/h4to.jpg')}
        style={styles.avatar}/>

          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={usuario}
            onChangeText={setUsuario}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            secureTextEntry={true}
            placeholder="Digite sua senha"
            value={senha}
            onChangeText={setSenha}
          />

          <Button title="Login" onPress={verificaUsuario} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  loginBox: {
    gap: 10,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
  },
  areaLogada: {
    flex: 1,
  },
  card: {
    padding: 16,
    marginBottom: 20,
  },
  bemVindo: {
    left: 75,
    fontSize: 18,
    marginBottom: 10,
  }, 
  avatar: {
  left: 100,
  height: 130,
  width: 130,
  borderRadius: 60,
  marginRight: 10,
  },
   
  avatar2: {
  left: 90,
  height: 130,
  width: 130,
  borderRadius: 60,
  marginRight: 10,
  }
});