function CardFooter({ theme, onToggleTheme, currentIndex, total, onPrev, onNext, likes, liked, onLike, onContact }) {
  return (
    <div className="card-footer">
      <button className="footer-dark-btn" onClick={onToggleTheme}>
        ☾ {theme === 'light' ? 'Dark' : 'Light'}
      </button>

      <div className="nav-group">
        <button className="nav-btn" onClick={onPrev}>&#8249;</button>
        <button className="nav-btn" onClick={onNext}>&#8250;</button>
        <span className="nav-counter">{currentIndex + 1}/{total}</span>
      </div>

      <button className={`like-btn ${liked ? 'liked' : ''}`} onClick={onLike}>
        {liked ? '♥' : '♡'} {likes}
      </button>

      <button className="contact-btn" onClick={onContact}>
        ✉ Contact
      </button>
    </div>
  );
}

export default CardFooter;
