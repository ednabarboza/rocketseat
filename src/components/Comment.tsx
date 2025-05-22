import { ThumbsUp, Trash } from 'phosphor-react'
import styles from './Comment.module.css'
import { Avatar } from './Avatar'
import { useState } from 'react'

interface CommentProps {
  content: string;
  onDeleteComment: (commentToDelete:string) => void;
}

export const Comment = ({content, onDeleteComment}:CommentProps) => {
  const [likeCount, setLikeCount] = useState(0)

  const handleRemoverComentário = () => {
    //console.log('Comentário Excluído!')
    onDeleteComment(content)
  }

  const handleLikeComment = () => {
    setLikeCount((atualState) => {
     return atualState + 1
    }) 
    // setLikeCount(likeCount + 1)
  }

  return (
    <div className={styles.comment}>
      <Avatar hasBorder={false} src='https:github.com/DevLuanWallace.png' alt=''/>
      <div className={styles.commentBox}>
        <div className={styles.commentContent}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>Edna Barboza</strong>
              <time title='11 de Maio às 08:13h' dateTime='2025-05-11 08:13:30'>Cerca de 2h</time>
            </div>
            <button title='Excluir comentário' onClick={handleRemoverComentário}>
              <Trash size={24}/>
            </button>
          </header>
          <p>{content}</p>
        </div>
        <footer>
          <button onClick={handleLikeComment}>
            <ThumbsUp/>
            Aplaudir <span>{likeCount}</span>
          </button>
        </footer>
      </div>
    </div>
  )
}

