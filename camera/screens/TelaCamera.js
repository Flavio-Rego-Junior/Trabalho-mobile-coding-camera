import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function TelaCamera({ adicionarFoto, irParaGaleria }) {
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [lado, setLado] = useState('back');
  const [mensagem, setMensagem] = useState('');
  const camera = useRef(null);

  if (!permissao) {
    return <View />;
  }

  if (!permissao.granted) {
    return (
      <View style={estilos.centro}>
        <Text style={estilos.texto}>
          Precisamos da permissão da câmera para tirar fotos.
        </Text>
        <TouchableOpacity style={estilos.botao} onPress={pedirPermissao}>
          <Text style={estilos.textoBotao}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function virarCamera() {
    if (lado === 'back') {
      setLado('front');
    } else {
      setLado('back');
    }
  }

  async function tirarFoto() {
    try {
      const foto = await camera.current.takePictureAsync();
      adicionarFoto(foto.uri);
      setMensagem('Foto salva');
      setTimeout(() => setMensagem(''), 2000);
    } catch (erro) {
      setMensagem('Não foi possível tirar a foto.');
      setTimeout(() => setMensagem(''), 2000);
    }
  }

  return (
    <View style={estilos.container}>
      <CameraView ref={camera} style={estilos.camera} facing={lado} />

      <Text style={estilos.mensagem}>{mensagem}</Text>

      <View style={estilos.linha}>
        <TouchableOpacity style={estilos.botao} onPress={virarCamera}>
          <Text style={estilos.textoBotao}>Virar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botao} onPress={tirarFoto}>
          <Text style={estilos.textoBotao}>Tirar foto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilos.botao}
          onPress={irParaGaleria}
        >
          <Text style={estilos.textoBotao}>Galeria</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  texto: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  mensagem: {
    color: 'white',
    textAlign: 'center',
    padding: 8,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 20,
  },
  botao: {
    backgroundColor: 'blue',
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 50,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
  },
});