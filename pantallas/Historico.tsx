import React, {useContext} from "react"; 
import {View, Text, FlatList} from "react-native"; 
import { BancoContext } from "../contexto/BancoContext"; 

export default function Historico(){ 

const {transacciones} = useContext(BancoContext); 

return( 
    <View style={{ padding: 20 }}>

        <Text>Historial de transacciones</Text>
        <FlatList
            data={transacciones}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
                <Text style={{ borderWidth: 1, marginTop: 10, padding: 10 }}>
                    {item}
                </Text>
            )}
        />

    </View> 
) 
} 