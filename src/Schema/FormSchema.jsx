// Schema/FormSchema.js - FULL HOOKS + STYLE 100% PASS!
export const createSchema = (config) => ({
  // 👇 FORM LAYOUT + STYLE 100% PASS!
  form: { 
    layout: config.form?.layout || "vertical", 
    size: config.form?.size || "medium",
    className: config.form?.className || "max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-4"
  },
  
  // 👇 ALL FIELDS (Any Add → Auto!)
  fields: config.fields || [],
  
  // 👇 SMART BUTTONS (Config Override!)
  buttons: config.buttons || [
    { type: "submit", label: "🚀 Submit", variant: "primary" },
    { type: "reset", label: "🔄 Reset", variant: "default" }
  ],
  
  // 👇 FULL HOOKS CONTROL! (Schema = BOSS!)
  hooks: {
    // API Auto Load
    apiUrl: config.hooks?.apiUrl || null,
    
    // Submit Auto
    submitTo: config.hooks?.submitTo || null,
    
    // Validation
    validation: config.hooks?.validation ?? true,
    
    // Auto Save Typing
    autoSave: config.hooks?.autoSave ?? false,
    
    // Communication
    showCommunication: config.hooks?.showCommunication ?? true
  },
  
  // 👇 YOUR STYLE 100% PASS!
  style: config.style || {
    form: "form-glass",
    label: "label-premium",
    input: "input-premium",
    textarea: "textarea-premium",
    select: "select-premium",
    checkbox: "checkbox-premium",
    buttons: "buttons-container",
    "input-container": "",
    "select-container": "",
    "field-container": "mb-4"
  }
});