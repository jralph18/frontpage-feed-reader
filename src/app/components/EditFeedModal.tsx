const EditFeedModal = () => {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Edit Feed</h2>
        <form>
          <label htmlFor="feed-name">Feed Name:</label>
          <input type="text" id="feed-name" name="feed-name" />

          <label htmlFor="feed-url">Feed URL:</label>
          <input type="text" id="feed-url" name="feed-url" />

          <button type="submit">Save</button>
        </form>
      </div>
    </div>
  );
};
