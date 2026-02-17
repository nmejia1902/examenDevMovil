import React, { useState } from "react";
import { BancoContext } from "../contexto/BancoContext";

export const BancoProvider = ({ children }: any) => {

    const [saldo, setSaldo] = useState(10000);
    const [transacciones, setTransacciones] = useState([
        "deposito L500",
        "retiro L200",
        "deposito L500"
    ]);


    const depositar = () => {
        setSaldo(saldo + 500);
        setTransacciones([...transacciones, "Deposito L500"])
    }


    const retirar = (monto: number) => {
        setSaldo(saldo - monto);
        setTransacciones([...transacciones, `Transferencia L${monto}`])
    };

    
    return (
        <BancoContext.Provider
            value={{
                saldo,
                transacciones,
                depositar,
                retirar
            }}
        >
            {children}
        </BancoContext.Provider>
    );
}; 