import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, IconButton, InputAdornment, useTheme } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { tokens } from "../theme";
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState(""); // Default email for testing
  const [password, setPassword] = useState(""); // Default password for testing
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const apiUrl = import.meta.env.VITE_API_URL; // Ensure this is defined in your .env file

  const handleLogin = () => {
    axios
      .post(`${apiUrl}/login`, { email, password }) // Use the correct endpoint
      .then((res) => {
        if (res.data.validation) {
          alert("You are logged in!");
          localStorage.setItem("token", res.data.token); // Store the JWT
          localStorage.setItem("auth", "true");
          navigate("/"); // Navigate to dashboard
        } else {
          alert("Incorrect Password!");
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
        setError("An error occurred. Please try again."); // Set error state
      });
  };

 /* useEffect(() => {
    if (localStorage.getItem("auth") === "true") {
      navigate("/"); // Redirect to dashboard
    }
  }, [navigate]);*/

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      sx={{
        backgroundColor: colors.primary[500],
      }}
    >
      <Box
        width="100%"
        maxWidth="400px"
        p={4}
        borderRadius="8px"
        sx={{ backgroundColor: colors.primary[400], boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)" }}
      >
        <Typography variant="h4" color={colors.grey[100]} textAlign="center" mb={3}>
          Admin Login
        </Typography>
        {error && (
          <Typography variant="body2" color={colors.redAccent[500]} mb={2}>
            {error}
          </Typography>
        )}
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
          InputLabelProps={{ style: { color: colors.grey[300] } }}
          InputProps={{
            style: {
              color: colors.grey[100],
              borderColor: colors.grey[300],
            },
          }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          variant="outlined"
          fullWidth
          margin="normal"
          InputLabelProps={{ style: { color: colors.grey[300] } }}
          InputProps={{
            style: {
              color: colors.grey[100],
              borderColor: colors.grey[300],
            },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={toggleShowPassword} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          variant="contained"
          fullWidth
          onClick={handleLogin}
          sx={{
            mt: 2,
            backgroundColor: colors.greenAccent[500],
            color: colors.grey[900],
            "&:hover": {
              backgroundColor: colors.greenAccent[400],
            },
          }}
        >
          Login
        </Button>
      </Box>
    </Box>
  );
};

export default Login;