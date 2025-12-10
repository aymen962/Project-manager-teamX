console.log("ProjectManager demarre....")

function creerProject(nom,description){
    return{
id : Date.now(),
nom : nom,
description : description,
taches :[]

    };
}
// Exemple 
 projetDemo=creerProject("Projet Demo","Projet de test pour ProjectManager");

console.log("Project cree :",projectDemo);