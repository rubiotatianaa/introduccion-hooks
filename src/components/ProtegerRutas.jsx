function ProtegerRutas({proteger}) {
    let token = JSON.parse(localStorage.getItem("token"));
    return token ? proteger : <h1>No tienes acceso a esta ruta</h1>;
}


export default ProtegerRutas;