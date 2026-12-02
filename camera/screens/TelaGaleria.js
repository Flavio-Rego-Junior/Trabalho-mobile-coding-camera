import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function TelaGaleria({ fotos, irParaCamera }) {
  return (
    <View style={estilos.container}>
      {fotos.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma foto ainda. Tire a primeira!</Text>
      ) : (
        <FlatList
          data={fotos}
          numColumns={2}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={estilos.foto} />
          )}
        />
      )}

      <TouchableOpacity
        style={estilos.botao}
        onPress={irParaCamera}
      >
        <Text style={estilos.textoBotao}>Voltar para a camera</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: 'black',
  },
  vazio: {
    backgroundColor: 'black',
    color: 'white',
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    marginTop: 0,
  },
  foto: {
    flex: 1,
    height: 200,
    margin: 5,
    borderRadius: 20,
  },
  botao: {
    backgroundColor: 'blue',
    padding: 14,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: 'white',
    fontSize: 16,
  },
});