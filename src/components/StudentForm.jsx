
import { useState } from "react";
import "./StudentForm.css";

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant
}) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(
    etudiantAModifier?.anneeEtude || etudiantAModifier?.anneeetude || ""
  );
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(
    etudiantAModifier?.image || etudiantAModifier?.photo || ""
  );

  const [erreurs, setErreurs] = useState({});

  function handleImage(e) {
    const fichier = e.target.files[0];

    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }

    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }

    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nouvellesErreurs.email = "Email invalide";
    }

    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }

    setErreurs(nouvellesErreurs);

    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      anneeEtude,
      groupe,
      ville,
      image
    };

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant
      });
    } else {
      onAjouterEtudiant(nouvelEtudiant);

      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
      setImage("");
      setErreurs({});
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>
        {etudiantAModifier
          ? "Modifier un étudiant"
          : "Ajouter un étudiant"}
      </h2>

      <div className="form-group">
        <label>Nom :</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
      </div>

      <div className="form-group">
        <label>Prénom :</label>
        <input
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
      </div>

      <div className="form-group">
        <label>Email :</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
      </div>

      <div className="form-group">
        <label>Téléphone :</label>
        <input
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
      </div>

      <div className="form-group">
        <label>Filière :</label>
        <select
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          <option value="">Choisir une filière</option>
          <option value="Génie logiciel et Systèmes d'information">
            Génie logiciel et Systèmes d'information
          </option>
          <option value="DSI">DSI</option>
          <option value="RSI">RSI</option>
        </select>
      </div>

      <div className="form-group">
        <label>Année d'étude :</label>
        <input
          type="text"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Groupe :</label>
        <input
          type="text"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Ville :</label>
        <input
          type="text"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Photo :</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />
      </div>

      {image && (
        <img
          src={image}
          alt="Aperçu de l'étudiant"
          className="preview-image"
        />
      )}

      <button type="submit" className="btn-submit">
        {etudiantAModifier
          ? "Enregistrer les modifications"
          : "Ajouter"}
      </button>
    </form>
  );
}

export default StudentForm;


