import { ChangeEvent, FormEvent, useState } from 'react'
import { Avatar } from './Avatar'
import { Comment } from './Comment'
import styles from './Post.module.css'
import { format, formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Author {
  avatarUrl: string;
  name: string;
  role: string;
}

interface Content {
  type: string;
  content: string;
}

interface PostProps {
  author: Author;
  content: Content[];
  publishedAt: Date;
}

export const Post = ({author, content, publishedAt}:PostProps) => {
   const [comments, setComments] = useState([
       'Post muito bacana, hein?! 👏👏', 
    ])

    const [newCommentText, setNewCommentText] = useState('')

  const publishedDateFromatted = format(publishedAt,"d 'de' MMMM 'às' HH:mm'h'", {
    locale: ptBR,
  })

  const publishedDateRelativeToNow = formatDistanceToNow(publishedAt, {
    locale: ptBR,
    addSuffix: true
  })

  const deleteComment = (commentToDelete:string) => {
    const commentsWithoutDeletedOne = comments.filter((comment) => {
      return comment !== commentToDelete
    })  
    setComments(commentsWithoutDeletedOne)  
  }

  const handleCreateNewComment = (event:FormEvent) => {
    event.preventDefault()

    setComments([...comments, newCommentText])
    setNewCommentText('')
  }

  const handleNewCommentChange = (event:ChangeEvent<HTMLTextAreaElement>) => {
    setNewCommentText(event.target.value)
  }

  const isNewCommentEmpty = newCommentText.length === 0

  return (
    <article className={styles.post}>
        <header>
            <div className={styles.author}>
                <Avatar src={author.avatarUrl}/>
                <div className={styles.authorInfo}>
                    <strong>{author.name}</strong>
                    <span>{author.role}</span>
                </div>
            </div>
            <time title={publishedDateFromatted} dateTime={publishedAt.toISOString()}>publicado {''}{publishedDateRelativeToNow}</time>
        </header>

        <div className={styles.content}>
            {
                content.map((line) => {
                    if(line.type === 'paragraph'){
                        return <p key={line.content}>{line.content}</p>
                    }else if(line.type === 'link'){
                      return <p key={line.content}><a href='#'>{line.content}</a></p> 
                    }
                })
            }
        </div>

        <form onSubmit={handleCreateNewComment} className={styles.commentForm}>
            <strong>Deixe seu feedback</strong>
            <textarea name='comment' value={newCommentText} onChange={handleNewCommentChange} placeholder='Deixe seu comentário'/>
            <footer>
                <button type='submit'  disabled={isNewCommentEmpty}>Publicar</button>
            </footer>          
        </form>

        <div className={styles.commentList}>
            {
                comments.map((comment) => {
                    return <Comment key={comment} content={comment} onDeleteComment={deleteComment}/>
                })
            }
        </div>
    </article>
  )
}

