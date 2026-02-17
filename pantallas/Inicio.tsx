import React, {useContext} from "react"; 
import {View, Text, Button, FlatList, StyleSheet} from "react-native";
import { BancoContext } from "../contexto/BancoContext"; 

export default function Inicio(){ 

const {saldo, transacciones, depositar} = useContext(BancoContext); 

    return (
        <View style={estilos.contenedor}>

            <Text style={estilos.titulo}>
                Bienvenido a BankCeutec
            </Text>

            <Text style={estilos.saldo}>
                Saldo Actual: L.{saldo}
            </Text>

            <Button title="Depositar" onPress={depositar} />

            <FlatList
                data={transacciones}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <Text style={estilos.item}>
                        {item}
                    </Text>
                )}
            />

        </View>
    );
} 

const estilos = StyleSheet.create({ 

contenedor:{ 
padding:20 
}, 

titulo:{ 
fontSize:30, 
marginTop:20 
}, 

saldo:{ 
fontSize:20, 
marginTop:20, 
marginBottom:10 
}, 

item:{ 
marginTop:20, 
borderWidth:1, 
padding:10 
} 

}); 