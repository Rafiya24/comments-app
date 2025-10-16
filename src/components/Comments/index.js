// Write your code here
import {Component} from 'react'
import './index.css'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {userName: '', comment: '', commentsList: []}

  onChangeUserName = event => {
    this.setState({userName: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  onClickAddComment = event => {
    event.preventDefault()
    const {userName, comment} = this.state

    const randomIndex = Math.ceil(
      Math.random(initialContainerBackgroundClassNames - 1),
    )

    const newComment = {
      id: uuidv4(),
      userName,
      comment,
      isLiked: false,
      initialClassName: initialContainerBackgroundClassNames[randomIndex],
      createdAt: new Date(),
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      userName: '',
      comment: '',
    }))
  }

  toggleLike = id => {
    const {commentsList} = this.state
    const updatedList = commentsList.map(each =>
      each.id === id ? {...each, isLiked: !each.isLiked} : each,
    )
    this.setState({commentsList: updatedList})
  }

  deleteComment = id => {
    console.log('del clicked')
    const {commentsList} = this.state
    const filteredList = commentsList.filter(each => each.id !== id)
    this.setState({commentsList: filteredList})
  }

  render() {
    const {userName, comment, commentsList} = this.state
    console.log(commentsList)

    return (
      <div className="background">
        <h1 className="heading">Comments</h1>
        <form onSubmit={this.onClickAddComment}>
          <div className="sub-container">
            <div className="comments-input-container">
              <p className="about">Say Something about 4.0 Technologies</p>
              <input
                value={userName}
                type="text"
                placeholder="Your Name"
                className="name"
                onChange={this.onChangeUserName}
              />
              <textarea
                value={comment}
                placeholder="Your Comment"
                className="comment"
                onChange={this.onChangeComment}
              />
              <button className="button" type="submit">
                Add Comment
              </button>
            </div>

            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
                alt="comments"
              />
            </div>
          </div>
        </form>

        <hr />
        <div className="bottom-container">
          <div className="count-container">
            <div className="count">{commentsList.length}</div>
            <div>
              <p className="para">Comments</p>
            </div>
          </div>
          <ul>
            {commentsList.map(each => (
              <CommentItem
                key={each.id}
                details={each}
                toggleLike={this.toggleLike}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
