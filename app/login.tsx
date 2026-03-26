import { StatusBar } from 'expo-status-bar';
import { Button, Image, ScrollView, Text, TextInput, View } from 'react-native';
import styles from './css/style';

export default function Login() {
  return (
    <View style={styles.container}>
        <Image source={require("../assets/sesisenai.png")} style={styles.imagem}/>
        <View style={styles.inputs}>
          <Text>LOGIN:</Text>
          <TextInput style={styles.input} placeholder='Insira seu CPF'/>
        </View>
        <View style={styles.inputs}>
          <Text>SENHA:</Text>
          <TextInput style={styles.input} placeholder='Insira sua senha'/>
        </View>

        <View>
          <Text>cadastrar</Text>
          <Text>esqueci a senha</Text>
        </View>

        <View>
          <Text>ENTRAR</Text>
        </View>
        <StatusBar style="auto"></StatusBar>
    </View>
  );
}