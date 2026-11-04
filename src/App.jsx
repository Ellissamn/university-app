
import { useState } from 'react'
import './App.css'

import photo from './assets/photo.png.jpg'
import photoSarra from './assets/sarra.webp'
import photoZied from './assets/zied.jpg'

import Header from './components/header.jsx'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'
import StudentCard from './components/StudentCard.jsx'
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

  // Ajouter un étudiant
  function ajouterEtudiant() {
    const nom = prompt("Entrez le nom :")
    if (!nom || !nom.trim()) return

    const prenom = prompt("Entrez le prénom :")
    if (!prenom || !prenom.trim()) return

    const email = prompt("Entrez l'email :")
    if (!email || !email.trim()) return

    const telephone = prompt("Entrez le téléphone :")
    if (!telephone || !telephone.trim()) return

    const nouvelEtudiant = {
      id: Date.now(),
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere: "Génie logiciel et Systèmes d'information",
      anneeetude: "2026/2027",
      groupe: "GLSI2",
      ville: "Tunisie",
      photo: photo
    }

    setEtudiants([...etudiants, nouvelEtudiant])
  }

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants(
      etudiants.filter((e) => e.id !== id)
    )
  }

  // Modifier le prénom d'un étudiant
  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Entrez le nouveau prénom :")

    if (!nouveauPrenom || !nouveauPrenom.trim()) return

    setEtudiants(
      etudiants.map((e) =>
        e.id === id
          ? { ...e, prenom: nouveauPrenom.trim() }
          : e
      )
    )
  }

  // Rechercher les étudiants par filière
  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <div>
      <Header />
      <Navbar />

      {/* Compteur */}
      <Counter />

      <div className="container" id="etudiants">

        <h2>Liste des étudiants</h2>

        {/* Recherche */}
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <br />
        <br />

        {/* Ajouter */}
        <button onClick={ajouterEtudiant}>
          Ajouter un étudiant
        </button>

        <br />
        <br />

        {/* Liste des étudiants */}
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

        {etudiantsFiltres.length === 0 && (
          <p>Aucun étudiant trouvé.</p>
        )}

      </div>

      <Footer />
    </div>
  )
}

export default App




