// Write your code here
import './index.css'

const {formatDistanceToNow} = require('date-fns')

const CommentItem = props => {
  const {details, toggleLike, deleteComment} = props
  const {id, userName, comment, isLiked, initialClassName, createdAt} = details
  let imageUrl

  console.log(createdAt)
  const result = formatDistanceToNow(new Date(createdAt), {
    addSuffix: true,
    includeSeconds: true,
  })
  console.log(result)

  const onClickLike = () => {
    toggleLike(id)
  }

  const onClickDelete = () => {
    deleteComment(id)
  }

  if (isLiked === true) {
    imageUrl =
      'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
  } else {
    imageUrl =
      'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  }

  return (
    <li className="item">
      <div className="item-sub-container">
        <div className={`round ${initialClassName}`}>{userName[0]}</div>
        <div>
          <div className="name-time-container">
            <h1 className="userName">{userName}</h1>
            <p className="result">{result}</p>
          </div>

          <p className="cmt">{comment}</p>
        </div>
      </div>
      <div className="image-container">
        <div>
          <button onClick={onClickLike}>
            <img src={imageUrl} alt="like" className="image" />
            Like
          </button>
        </div>
        <div>
          <button onClick={onClickDelete} data-testid="delete">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png "
              alt="delete"
            />
          </button>
        </div>
      </div>
      <div>
        <hr />
      </div>
    </li>
  )
}

export default CommentItem
