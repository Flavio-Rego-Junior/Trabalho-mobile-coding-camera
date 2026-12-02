import { useState } from 'react';
import { View } from 'react-native';

import TelaCamera from './screens/TelaCamera';
import TelaGaleria from './screens/TelaGaleria';

export default function App() {
  const [tela, setTela] = useState('camera');
  const [fotos, setFotos] = useState([]);

  function adicionarFoto(uri) {
    setFotos([uri, ...fotos]);
  }

  return (
    <View style={{ flex: 1 }}>
      {tela === 'camera' ? (
        <TelaCamera
          adicionarFoto={adicionarFoto}
          irParaGaleria={() => setTela('galeria')}
        />
      ) : (
        <TelaGaleria
          fotos={fotos}
          irParaCamera={() => setTela('camera')}
        />
      )}
    </View>
  );
}