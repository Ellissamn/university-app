<form action="">
    <label htmlFor="nom">Nom:</label>
    <input type="text" id="nom" name="nom" />
    <label htmlFor="prenom">Prénom</label>
    <input type="text" id="prenom" name="prenom" />
    <label htmlFor="email">Email:</label>
    <input type="email" id="email" name="email" />
    <label htmlFor="telephone">Telephone:</label>
    <input type="text" id="telephone" name="telephone" />
    <label htmlFor="filiere">Filière:</label>
    <select name="filiere" id="filiere" required>
        <option value="">Choisir une filière:</option>
        <option value="glsi">GLSI</option>
        <option value="iot">IOT</option>
        <option value="irs">IRS</option>
    </select>
    <label htmlFor="anneeetude">Année d'étude:</label>
    <input type="text" id="anneeetude" name="anneeetude" />
    <label htmlFor="groupe">Groupe:</label>
    <input type="text" id="groupe" name="groupe" />
    <label htmlFor="ville">Ville:</label>
    <input type="text" id="ville" name="ville" />
    <label htmlFor="image">Image:</label>
    <input type="file" id="image" accept="" />
    <button type="submit">Ajouter</button>
    const[nom,setNom]=useState("");
    const[prenom,setPrenom]=useState("");
    const[email,setEmail]=useState("");
    const[telephone,setTelephone]=useState("");
    const[filiere,setFiliere]=useState("");
    const[anneeEtude,setAnneeEtude]=useState("");
    const[groupe,setGroupe]=useState("");
    const[ville,setVille]=useState("");
    const[image,setImage]=useState("");
</form>