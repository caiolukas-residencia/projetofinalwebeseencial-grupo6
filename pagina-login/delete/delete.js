async function deleteUser() {

    const usuario = getInfo('infoUser');

    if (!usuario || !usuario.id) {
        alert('Usuário não encontrado');
        return;
    }

    const id = usuario.id;

    try {

        const response = await fetch(`${api}/${id}`, {
            method: "DELETE",
            headers: {
                "Content-type": "application/json"
            },
        });

        if (!response.ok) {
            throw new Error("Erro ao deletar");
        }

        deleteInfo('infoUser');
        window.location.href = "../login/login.html";

        alert('Usuario deletado com sucesso');
    }

    catch (e) {
        alert('Não foi possivel deletar os dados nesse momento, tente mais tarde.');
    }

    console.log("usuario:", usuario);
    console.log("id:", id);
    console.log("api:", api);
    

}
