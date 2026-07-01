const url = "https://judy-unprotectable-quadrennially.ngrok-free.dev/api/data/?kilasy_nom=K8&kilasy_sokajy=B";

async function GetData(){
    try {
        const reponse = await fetch(url, {
            method: 'GET',
            headers: {
                'ngrok-skip-browser-warning': 'true',
                'Content-Type': 'application/json'
            }
        });

        if(!reponse.ok){
            throw new Error('Erreur HTTP : ${reponse.status}');
        }

        const data = await reponse.json();

        console.log(data);
        return data;
    } catch (error) {
        console.error("Un probleme est surenue lors du fetch",error);
    }
}

