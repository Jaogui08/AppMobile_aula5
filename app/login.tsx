import { StatusBar } from 'expo-status-bar';
import { Image, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './css/style';

export default function Login() {
  return (
    <View style={styles.container}>
        <Image source={require("../assets/sesisenai.png")} style={styles.imagem}/>
        <View style={styles.main}>
          <View style={styles.inputs}>
            <Text>LOGIN:</Text>
            <TextInput style={styles.input} placeholder='Insira seu CPF'/>
          </View>
          <View style={styles.inputs}>
            <Text>SENHA:</Text>
            <TextInput style={styles.input} placeholder='Insira sua senha'/>
          </View>

          <View style={styles.links}>
            <Text style={styles.linksTexto}>cadastrar</Text>
            <Text style={styles.linksTexto}>esqueci a senha</Text>
          </View>
        </View>

        <View>
          <Text style={styles.botao}>ENTRAR</Text>
        </View>
        <StatusBar style="auto"></StatusBar>
    </View>
  );
}