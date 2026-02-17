import React, {useContext, useState} from "react";
import {View, TextInput, Button, Alert, StyleSheet} from "react-native";
import { BancoContext } from "../contexto/BancoContext";

export default function Transferencia(){

  const {saldo, retirar} = useContext(BancoContext);

  const [cuenta,setCuenta] = useState("");
  const [nombre,setNombre] = useState("");
  const [monto,setMonto] = useState("");

  const transferir = () => {

    let valor = Number(monto);

    if(valor <= saldo){
      retirar(valor);
      Alert.alert("La transferencia se a realizado con exito!");
      setMonto("");
    }else{
      Alert.alert("No cuenta no tiene dinero para hacer la transaccion");
    }
  };

  return(
    <View style={estilos.contenedor}>

      <TextInput
        placeholder="Numero de cuenta"
        value={cuenta}
        onChangeText={setCuenta}
        style={estilos.input}
      />

      <TextInput
        placeholder="Monto"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
        style={estilos.input}
      />

      <TextInput
        placeholder="Nombre destinatario de la Cuenta"
        value={nombre}
        onChangeText={setNombre}
        style={estilos.input}
      />

      <Button title="Transferir saldo" onPress={transferir} />

    </View>
  );
}

const estilos = StyleSheet.create({

  contenedor:{
    padding:20
  },

  input:{
    borderWidth:1,
    marginBottom:10,
    padding:8
  }

});
