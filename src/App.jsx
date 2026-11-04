
import './App.css'
import photo from './assets/photo.png.jpg'
import photoSarra from './assets/sarra.webp'
import photoZied from './assets/zied.jpg'
import Header from './components/header.jsx'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx';
import StudentCard from './components/StudentCard.jsx'

function App() {
  const etudiant = [
    {
      nom: "mounani",
      prénom: "Ellissa",
      email: "ellissamounani3@gmail.com",
      téléphone: "99251358",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI2",
      ville: "mahdia",
      photo: photo
    },
    {
      nom: "sarra",
      prénom: "trabelsi",
      email: "sarre.trabelsi@gmail.com",
      téléphone: "92518568",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI1",
      ville: "sousse",
      photo: photoSarra
    },
    {
      nom: "mariem",
      prénom: "khalfallah",
      email: "mariem.khalfallah@gmail.com",
      téléphone: "98963147",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI1",
      ville: "nabeul",
      photo: photoZied
    }
  ]

  return (
    <div>
      <Header />
      <Navbar />

      <div className="container">
        {etudiant.map((e) => (
          <StudentCard
            key={e.email}
            nom={e.nom}
            prenom={e.prénom}
            email={e.email}
            telephone={e.téléphone}
            filiere={e.Filière}
            anneeetude={e.Annéeétude}
            groupe={e.Groupe}
            ville={e.ville}
            photo={e.photo}
          />
        ))}
      </div>

      <Footer />
    </div>
  )
}

export default App


