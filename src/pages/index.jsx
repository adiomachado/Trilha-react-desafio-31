import { useState, useCallback, useMemo } from 'react';

const Teste = () => {

    const [ name, setName ] = useState("Adio");

    const handleChangeName = useCallback(() => {
        setName(prev => prev === "Adio" ? "Pablo" : "Adio")
    },[])
    
    const [ age, setAge ] = useState("59");

    const handleChangeAge = useCallback(() => {
        const newAge = 10 * age;
        console.log(`nova idade`, age, newAge);
        setAge(prev => prev === 59 ? 35 : 59)
    },[age]);
    /*
    // useMemo é usado para memorizar valores, não é necessário nesse caso
    const calculo = useMemo(() => {
        console.log(`calculando`, age);
        return 10 * age
    }, [age ]);

    console.log(`renderizou`, calculo); */

    return (
        <div>
            <p>
              Idade: {age }
            </p>
            <br />
             <p>
              Nome: {name }
            </p>
            <button onClick={handleChangeAge}>Mudar Idade </button > 
            <br />
            <button onClick={handleChangeName}>Mudar Nome</button>
        </div>
    );
}
export { Teste };