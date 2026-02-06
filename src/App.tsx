import { AreaCuadrado } from './typescript/AreaCuadrado';
import { SumaElementos } from './typescript/SumaElementos';
import { FuncionMap } from './typescript/FuncionMap';
import { Promedio } from './typescript/Promedio';
import { Contador } from './typescript/Contador';


const App = () => {
  return (
    <div className="container mt-4">
      <h1 className="text-center">Ejercicios TS - React</h1>
      <hr />
      <AreaCuadrado />
      <SumaElementos />
      <FuncionMap/>
      <Promedio/>
      <Contador/>
    </div>
  )
}


export default App;