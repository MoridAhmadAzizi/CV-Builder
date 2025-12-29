function Title({ onChange }) {
  const handleChange = (e) => {
    onChange({ [e.target.name]: e.target.value });
  };
  return (
    <details>
      <summary>Title</summary>
      <div className="one-clo design">
        <h3>Title</h3>
        <input placeholder="Enter the title of your Resume" name="title" onChange={handleChange} />
      </div>
    </details>
  )
}

export default Title
