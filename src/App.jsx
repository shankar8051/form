// App.js - YOUR EXACT SCHEMA + FULL HOOKS!
import React from 'react';
import './index.css';
import FormBuilder from './Schema/Form';
import { createSchema } from './Schema/formSchema'; // 👈 Match file casing!

const myStyledForm = createSchema({
  // 👇 YOUR EXACT FORM STYLE!
  form: { 
    className: "max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg" 
  },
  
  fields: [
    { type: "input", name: "username", label: "Username", placeholder: "Enter username", required: true },
    { type: "password", name: "password", label: "Password", required: true }
  ],
  
  // 👇 FULL HOOKS = INSTANT POWER!
  hooks: { 
    validation: true,
    apiUrl: "https://jsonplaceholder.typicode.com/users/1",    // 👈 Auto Load!
    submitTo: "https://jsonplaceholder.typicode.com/posts",    // 👈 Auto Save!
    autoSave: true                                               // 👈 Typing Save!
  },
  
  // 👇 YOUR EXACT STYLE PASS!
  style: {
    form: "form-glass",
    label: "label-premium",
    input: "input-premium",
    "password-container": "relative",
    buttons: "buttons-container flex justify-end space-x-3 mt-6"
  },

  // 👇 YOUR CUSTOM BUTTONS!
  buttons: [
    { type: "submit", label: "🔐 Login", variant: "primary" },
    { type: "reset", label: "🔄 Reset", variant: "secondary" }
  ]
});

function App() {
  const handleSubmit = (data) => {
    console.log("✅ LOGIN SUCCESS:", data);
  };

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <h1 className="text-center text-2xl font-bold text-blue-600 mb-8">
        🎯 DIV AUTO STYLING - YOUR SCHEMA!
      </h1>
      <FormBuilder schema={myStyledForm} onSubmit={handleSubmit} />
    </div>
  );
}

export default App;