import React, { useState, useEffect } from "react";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import { tokens } from "../theme.jsx";
import { useNavigate, useParams, useLocation } from "react-router-dom";

const EditUser = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const navigate = useNavigate();
  const { id } = useParams(); // To extract the user ID from the URL
  const location = useLocation(); // To get passed state

  // Fallback to location state or initialize an empty object
  const initialUserData = location.state?.user || {
    id: "",
    name: "",
    designation: "",
    phone: "",
    email: "",
    accessLevel: "",
  };

  // State for form data
  const [formData, setFormData] = useState(initialUserData);

  // If no state data is available, fetch user details by ID from the backend
  useEffect(() => {
    if (!location.state?.user) {
      const fetchUserData = async () => {
        try {
          const response = await fetch(`http://localhost:2000/team/${id}`); // Fetch user by ID
          if (response.ok) {
            const userData = await response.json();
            setFormData(userData); // Populate formData with fetched data
          } else {
            console.error("Failed to fetch user data:", response.statusText);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };

      fetchUserData();
    }
  }, [id, location.state?.user]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:2000/team/edit/${formData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("User updated successfully!");
        navigate("/team"); // Redirect back to the Team page
      } else {
        alert("Failed to update the user");
      }
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <Box m="20px">
      <Typography variant="h3" color={colors.greenAccent[400]} gutterBottom>
       Edit User
      </Typography>
      <form onSubmit={handleSubmit}>
        <Box display="grid" gap="20px" gridTemplateColumns="repeat(2, 1fr)">
          <TextField
            label="Name"
            name="name"
            value={formData.name} // Display respective data
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Designation"
            name="designation"
            value={formData.designation} // Display respective data
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Phone"
            name="phone"
            value={formData.phone} // Display respective data
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            value={formData.email} // Display respective data
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Access Level"
            name="accessLevel"
            value={formData.accessLevel} // Display respective data
            onChange={handleChange}
            fullWidth
          />
        </Box>
        <Box display="flex" justifyContent="space-between" mt="20px">
          <Button
            type="button"
            onClick={() => navigate("/team")}
            sx={{
              backgroundColor: colors.redAccent[400],
              color: colors.grey[100],
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            sx={{
              backgroundColor: colors.greenAccent[600],
              color: colors.grey[100],
            }}
          >
            Update
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EditUser;
