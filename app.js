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

const projets =[
    {id : 1 , nom :"Projet 1 "},
     {id : 2 , nom :"Projet 2 "}
];
console nouvelleListe = suprrimerProject(projets , 1);
console.log("liste apres suprression",nouvelleListe);

console.log("Project cree :",projectDemo);