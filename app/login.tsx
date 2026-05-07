import { StatusBar } from 'expo-status-bar';
import { Image, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './css/style';
import FormField from './components/FormField';

export default function Login() {
  return (
    <View style={styles.container}>
        <Image source={require("../assets/sesisenai.png")} style={styles.imagem}/>
        <View style={styles.main}>
          <FormField placeholder={'Insira seu e-mail'} label={'E-mail'} secure={false}></FormField>
          
          <FormField placeholder={'Insira sua senha'} label={'Senha'} secure={true}></FormField>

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