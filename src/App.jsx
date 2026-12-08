
import { useState } from 'react'
import './App.css'

import photo from './assets/photo.png.jpg'
import photoSarra from './assets/sarra.webp'
import photoZied from './assets/zied.jpg'

import Header from './components/header.jsx'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'
import StudentCard from './components/StudentCard.jsx'
import StudentForm from './components/StudentForm.jsx'
import Counter from './components/counter.jsx'

function App() {

  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nom: "mounani",
      prenom: "Ellissa",
      email: "ellissamounani3@gmail.com",
      telephone: "99251358",
      filiere: "Génie logiciel et Systèmes d'information",
      anneeetude: "2026/2027",
      groupe: "GLSI2",
      ville: "mahdia",
      photo: photo
    },
    {
      id: 2,
      nom: "sarra",
      prenom: "trabelsi",
      email: "sarre.trabelsi@gmail.com",
      telephone: "92518568",
      filiere: "Génie logiciel et Systèmes d'information",
      anneeetude: "2026/2027",
      groupe: "GLSI1",
      ville: "sousse",
      photo: photoSarra
    },
    {
      id: 3,
      nom: "mariem",
      prenom: "khalfallah",
      email: "mariem.khalfallah@gmail.com",
      telephone: "98963147",
      filiere: "Génie logiciel et Systèmes d'information",
      anneeetude: "2026/2027",
      groupe: "GLSI1",
      ville: "nabeul",
      photo: photoZied
    }
  ])

  const [recherche, setRecherche] = useState("")

  const [etudiantAModifier, setEtudiantAModifier] = useState(null)

  function ajouterEtudiant(nouvelEtudiant) {

    const etudiantAvecId = {
      id: Date.now(),
      nom: nouvelEtudiant.nom,
      prenom: nouvelEtudiant.prenom,
      email: nouvelEtudiant.email,
      telephone: nouvelEtudiant.telephone,
      filiere: nouvelEtudiant.filiere,
      anneeetude: nouvelEtudiant.anneeEtude,
      groupe: nouvelEtudiant.groupe,
      ville: nouvelEtudiant.ville,
      photo: nouvelEtudiant.image
    }

    setEtudiants((anciensEtudiants) => [
      ...anciensEtudiants,
      etudiantAvecId
    ])
  }
  function modifierEtudiant(id) {

    const etudiant = etudiants.find((e) => e.id === id)

    setEtudiantAModifier(etudiant)
  }
  function enregistrerModification(etudiantModifie) {

    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((e) =>
        e.id === etudiantAModifier.id
          ? {
              ...e,
              nom: etudiantModifie.nom,
              prenom: etudiantModifie.prenom,
              email: etudiantModifie.email,
              telephone: etudiantModifie.telephone,
              filiere: etudiantModifie.filiere,
              anneeetude: etudiantModifie.anneeEtude,
              groupe: etudiantModifie.groupe,
              ville: etudiantModifie.ville,
              photo: etudiantModifie.image
            }
          : e
      )
    )

    setEtudiantAModifier(null)
  }
  function supprimerEtudiant(id) {

    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((e) => e.id !== id)
    )

    if (etudiantAModifier?.id === id) {
      setEtudiantAModifier(null)
    }
  }
  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <div>

      <Header />
      <Navbar />

      {}
      <Counter />

      <div className="container" id="etudiants">

        <h2>Liste des étudiants</h2>

        {}
        <div className="student-controls">
          <input
            type="text"
            placeholder="Rechercher par filière..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        {}
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={
            etudiantAModifier
              ? {
                  ...etudiantAModifier,
                  image: etudiantAModifier.photo,
                  anneeEtude: etudiantAModifier.anneeetude
                }
              : null
          }
          onModifierEtudiant={enregistrerModification}
        />

        {}
        <div className="students-list">

          {etudiantsFiltres.map((e) => (
            <StudentCard
              key={e.id}
              id={e.id}
              nom={e.nom}
              prenom={e.prenom}
              email={e.email}
              telephone={e.telephone}
              filiere={e.filiere}
              anneeetude={e.anneeetude}
              groupe={e.groupe}
              ville={e.ville}
              photo={e.photo}
              onSupprimer={supprimerEtudiant}
              onModifier={modifierEtudiant}
            />
          ))}

        </div>

        {etudiantsFiltres.length === 0 && (
          <p>Aucun étudiant trouvé.</p>
        )}

      </div>

      <Footer />

    </div>
  )
}

export default App
