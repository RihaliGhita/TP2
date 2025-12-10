const produits = [ { nom: "Pomme", prix: 3 },
{ nom: "Banane", prix: 2 },
{ nom: "Kiwi", prix: 5 },
{ nom: "Mangue", prix: 8 }];

function filtrerProduits(tableau, callback){
      for(let i=0;i<tableau.length;i++){
        if(callback(tableau[i]))
            console.log(tableau[i]);
              
      }
}
//on a callback on a fonction filtrer prend en parametre fonction anonyme
const filtrer = filtrerProduits(produits, function (produit) {  
                                         return produit.prix < 5;});

filtrer.foreach(p => console.log(p.nom + " : " + p.prix + " DH"));
