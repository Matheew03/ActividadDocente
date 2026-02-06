export const FuncionMap = () => {

  const arreglo: number[] = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

  const nuevoArreglo = arreglo.map((numero: number) => {
    return numero / 5;
  });

  return (
    <div className="card mt-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title text-success">Ejercicio 3</h5>

        <p>Arreglo 1:</p>
        <strong>{arreglo.join(" , ")}</strong>

        <p className="mt-2">Arreglo dividido entre 5:</p>
        <strong>{nuevoArreglo.join(" , ")}</strong>
      </div>
    </div>
  )
}
