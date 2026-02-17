// import { useState } from "react";

// function Contact() {

//   const [formDetails, setFormDetails] = useState({
//     name: "",
//     email: ""
//   });

//   const handleChange = (e) => {
//     setFormDetails({
//       ...formDetails,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Form submitted successfully!");
//   };

//   return (
//     <>
//       <h1>Contact Information</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Enter Name"
//           value={formDetails.name}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Enter Email"
//           value={formDetails.email}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <button type="submit">Submit</button>
//       </form>

//       <h2>Preview:</h2>
//       <p>Name: {formDetails.name}</p>
//       <p>Email: {formDetails.email}</p>
//     </>
//   );
// }

// export default Contact;

import { useState } from "react";

function Contact() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    // if (inputValue.trim() === "") return;

    setItems([...items, inputValue]);
    setInputValue("");
  };

  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  return (
    <>
      
        <div className="flex flex-wrap items-center justify-center ">
      <input
        type="text"
        placeholder="Enter something..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button className="border p-1 m-1 bg-green-400 " onClick={handleAdd}>Add</button>

      

      {items.map((item, index) => (
        <div key={index}>
          <span>{item}</span>
          <button className="border p-1 m-1 bg-red-400" onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}
      
      
    </div>
    </>
  );
}

export default Contact;
