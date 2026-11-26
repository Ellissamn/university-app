
import { useState } from 'react'
import './StudentCard.css'

function StudentCard(props) {

  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false)

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles)
  }

  return (
    <div className="card">

      <h1>Fiche étudiant</h1>

      <img
        src={props.photo}
        alt="Photo de l'étudiant"
        width="150"
      />

      <p>
        <strong>Nom et prénom :</strong> {props.nom} {props.prenom}
      </p>

      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année d'étude :</strong> {props.anneeetude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>
      <p><strong>Ville :</strong> {props.ville}</p>

      {/* Affichage conditionnel des coordonnées */}
      {coordonneesVisibles && (
        <div>
          <p><strong>Téléphone :</strong> {props.telephone}</p>
          <p><strong>Email :</strong> {props.email}</p>
        </div>
      )}

      {/* Bouton afficher / masquer */}
      <button onClick={basculerInformations}>
        {coordonneesVisibles
          ? "Masquer les informations"
          : "Afficher les informations"}
      </button>

      <br />
      <br />

      {/* Bouton contacter */}
      <a href={`mailto:${props.email}`}>
        <button>Contacter</button>
      </a>

      <br />
      <br />

      {/* Bouton modifier */}
      <button onClick={() => props.onModifier(props.id)}>
        Modifier
      </button>

      <br />
      <br />

      {/* Bouton supprimer */}
      <button onClick={() => props.onSupprimer(props.id)}>
        Supprimer
      </button>

    </div>
  )
}

export default StudentCard

