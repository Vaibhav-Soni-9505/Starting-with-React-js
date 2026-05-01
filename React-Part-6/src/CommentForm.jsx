import { useState } from "react";

export default function Comment() {
  let [formData, setFormData] = useState({
    username: "",
    remark: "",
    rating: 5,
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleformSubmit = (event) => {
    console.log(formData);
    event.preventDefault();
    setFormData({
      username: "",
      remark: "",
      rating: 5,
    });
  };

  return (
    <div>
      <h1>Give a Comment!</h1>
      <form action="/" onSubmit={handleformSubmit}>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          placeholder="username"
          id="username"
          onChange={handleInputChange}
          value={formData.username}
          name="username"
        />
        <br />
        <br />
        <label htmlFor="remark">Remark:</label>
        <textarea
          id="remark"
          placeholder="add remark"
          onChange={handleInputChange}
          value={formData.remark}
          name="remark"
        ></textarea>
        <br />
        <br />
        <label htmlFor="rating">Rating:</label>
        <input
          type="number"
          placeholder="rating"
          id="rating"
          onChange={handleInputChange}
          value={formData.rating}
          name="rating"
          min={1}
          max={5}
        />
        <br />
        <br />
        <button>Add a Comment</button>
      </form>
    </div>
  );
}
