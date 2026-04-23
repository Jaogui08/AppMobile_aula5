import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: "center",
    justifyContent: "center",
    display: "flex"
  },
  main: {
    width: "95%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 90,
    marginBottom: 180
  },
  inputs: {
    width: "80%",
    marginBottom: 20
  },
  input: {
    borderColor: "#cccccc",
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10
  },
  imagem: {
    width: "80%",
    height: 40
  },
  links: {
    alignItems: "flex-end",
    width: "80%",
    gap: 15,
    marginTop: 20
  },
  linksTexto: {
    color: "#820f82",
    fontSize: 15
  },
  botao: {
    backgroundColor: "#005caa",
    color: "#ffffff",
    paddingInline: 70,
    padding: 15,
    borderRadius: 10
  }
});

export default styles;