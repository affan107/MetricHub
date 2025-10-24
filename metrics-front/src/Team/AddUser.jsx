import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { tokens } from "../theme";
import { useNavigate } from "react-router-dom";

const AddUser = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const navigate = useNavigate();

  // State to manage form data and errors
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    phone: "",
    email: "",
    accessLevel: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    designation: "",
    phone: "",
    email: "",
    accessLevel: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // Validate form fields
  const validate = () => {
    let isValid = true;
    let newErrors = { ...errors };

    // Name validation
    if (!formData.name) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }

    // Phone validation (optional example: only numbers)
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
      isValid = false;
    }


    // Set errors
    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = async() => {
    if (validate()) {
      console.log("Submitted Data:", formData);
    }
        try {
            // Send POST request to backend
            const response = await fetch("http://localhost:2000/team", {
            method: "POST",
            headers: {
                "Content-Type": "application/json", // Send data as JSON
            },
                body: JSON.stringify(formData), // Convert formData to JSON
            });
  
        const data = await response.json(); // Get response data
  
        if (response.ok) {
          
          alert("User added successfully!");
          navigate("/team"); 
        } else {
          alert(`Error: ${data.message || "Something went wrong"}`);
        }
      } catch (error) {
        // Handle network or other errors
        console.error("Error sending data to backend:", error);
        alert("Error connecting to server. Please try again.");
      }
    
  };

  return (
    <Box
      m="20px"
      p="20px"
      backgroundColor={colors.primary[400]}
      borderRadius="8px"
      boxShadow="0px 4px 10px rgba(0, 0, 0, 0.2)"
    >
      <Typography variant="h4" color={colors.grey[100]} mb={2}>
        Add New Team Member
      </Typography>

      {/* Form Fields */}
      <TextField
        fullWidth
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        margin="normal"
        error={Boolean(errors.name)}
        helperText={errors.name}
      />
      <TextField
        fullWidth
        label="Designation"
        name="designation"
        value={formData.designation}
        onChange={handleChange}
        margin="normal"
        error={Boolean(errors.designation)}
        helperText={errors.designation}
      />
      <TextField
        fullWidth
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        margin="normal"
        error={Boolean(errors.phone)}
        helperText={errors.phone}
      />
      <TextField
        fullWidth
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        margin="normal"
        error={Boolean(errors.email)}
        helperText={errors.email}
      />
      <TextField
        fullWidth
        label="Access Level"
        name="accessLevel"
        value={formData.accessLevel}
        onChange={handleChange}
        margin="normal"
        error={Boolean(errors.accessLevel)}
        helperText={errors.accessLevel}
      />

      {/* Buttons */}
      <Box mt={3} display="flex" justifyContent="space-between">
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate("/team")}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default AddUser;
