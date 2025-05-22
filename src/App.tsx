import { Header } from "./components/Header"
import { Post } from "./components/Post"

import './global.css'
import styles from "../src/App.module.css"
import { Sidebar } from "./components/Sidebar"

const posts = [
  {
    id: 1,
    author: {
      avatarUrl: 'https:github.com/queziacanutho.png',
      name: 'Kezia Canutho',
      role: 'Developer'
    },
    content: [
      {type: 'paragraph', content: 'Fala galeraa 👋'},
      {type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀'},
      {type: 'link', content: '👉jane.design/doctorcare'},
    ],
    publishedAt: new Date('2025-02-01 20:00:00'),
  },
  {
    id: 2,
    author: {
      avatarUrl: 'https:github.com/lsmachado4.png',
      name: 'Lucas Machado',
      role: 'Web Developer'
    },
    content: [
      {type: 'paragraph', content: 'Boa tarde, pessoal'},
      {type: 'paragraph', content: 'Acabei de subir mais um projeto, venham conferir!'},
      {type: 'link', content: '👉lucas.dev/port'},
    ],
    publishedAt: new Date('2025-03-02 20:00:00'),
  }
]

function App() {

  return (
    <div>
      <Header/>
        <div className={styles.wapper}>
          <Sidebar/>
            <main>
              {
                posts.map(post => {
                  return (
                  <Post 
                    key={post.id}
                    author={post.author}
                    content={post.content}
                    publishedAt={post.publishedAt}
                  />
                ) 
                })
              }
            </main>
        </div>
    </div>

    
  )
}

export default App
