import { useState } from 'react'
import './App.css'

function App() {
  const [taches, setTaches] = useState([])
  const [texte, setTexte] = useState('')

  function ajouterTache(e) {
    e.preventDefault()
    if (texte.trim() === '') return

    setTaches([...taches, { id: Date.now(), texte: texte.trim(), faite: false }])
    setTexte('')
  }

  function basculerTache(id) {
    setTaches(taches.map((t) => (t.id === id ? { ...t, faite: !t.faite } : t)))
  }

  function supprimerTache(id) {
    setTaches(taches.filter((t) => t.id !== id))
  }

  return (
    <main>
      <h1>Todo list</h1>

      <form onSubmit={ajouterTache}>
        <input
          type="text"
          placeholder="Nouvelle tâche..."
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      {taches.length === 0 && <p className="vide">Aucune tâche</p>}

      <ul>
        {taches.map((t) => (
          <li key={t.id} className={t.faite ? 'faite' : ''}>
            <span onClick={() => basculerTache(t.id)}>{t.texte}</span>
            <button onClick={() => supprimerTache(t.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
